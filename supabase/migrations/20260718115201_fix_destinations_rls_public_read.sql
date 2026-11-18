/*
# Fix destinations SELECT policy to unrestricted public read

All destinations are public tourism data. Change USING clause to (true) so
the anon key can always read rows without any predicate blocking.
*/
DROP POLICY IF EXISTS "destinations_select" ON destinations;
CREATE POLICY "destinations_select" ON destinations
  FOR SELECT TO anon, authenticated
  USING (true);

-- Clear previous seed data
DELETE FROM destinations;
