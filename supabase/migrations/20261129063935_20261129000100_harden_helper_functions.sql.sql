/*
# Harden helper functions (follow-up to RLS tightening)

1. `public.guard_profile_role()` (trigger function): revoke EXECUTE from
   PUBLIC, anon and authenticated — it is only ever invoked by the trigger
   on profiles, never called directly, and must not be exposed as RPC.
2. `public.is_admin()`: replaced with a SECURITY INVOKER version (same
   body, same name/signature — CREATE OR REPLACE keeps the dependent RLS
   policies intact). It only reads the caller's own profiles row (every
   user can already read their own profile via RLS), so definer rights
   are unnecessary and made the function an attractive direct-RPC target.
   EXECUTE stays granted to authenticated (policy expressions run it as
   the querying user); revoked from PUBLIC and anon.
*/

REVOKE EXECUTE ON FUNCTION public.guard_profile_role() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
