/*
# Create contact message intake

1. New Tables
- `contact_messages`
- `id` (uuid, primary key) — unique message identifier.
- `name` (text) — sender-provided name.
- `email` (text) — sender-provided reply address.
- `subject` (text) — message subject.
- `message` (text) — message body.
- `created_at` (timestamptz) — server-generated submission time.

2. Security
- Enable row-level security on `contact_messages`.
- Allow anonymous and authenticated visitors to submit bounded contact messages.
- Deny anonymous and authenticated reads, updates, and deletes so submitted messages are not exposed through the public browser client.
- Revoke non-insert table privileges from the browser roles.

3. Important Notes
- This table is an intake queue for the site's contact form.
- The browser never receives submitted message records after insertion.
*/

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 320),
  subject text NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 200),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

REVOKE SELECT, UPDATE, DELETE ON public.contact_messages FROM anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "public_submit_contact_messages" ON public.contact_messages;
CREATE POLICY "public_submit_contact_messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 320
  AND char_length(subject) BETWEEN 1 AND 200
  AND char_length(message) BETWEEN 1 AND 5000
);

DROP POLICY IF EXISTS "deny_read_contact_messages" ON public.contact_messages;
CREATE POLICY "deny_read_contact_messages"
ON public.contact_messages FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "deny_update_contact_messages" ON public.contact_messages;
CREATE POLICY "deny_update_contact_messages"
ON public.contact_messages FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "deny_delete_contact_messages" ON public.contact_messages;
CREATE POLICY "deny_delete_contact_messages"
ON public.contact_messages FOR DELETE
TO anon, authenticated
USING (false);