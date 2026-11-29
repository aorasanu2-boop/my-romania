/*
# Tighten RLS: admin-only content writes, review authorship, role-change guard

1. Purpose
- Previously ANY authenticated user could INSERT / UPDATE / DELETE rows in
  destinations, hotels and restaurants (policies with USING (true)), and even
  anonymous visitors could INSERT reviews. Anyone who signed up could erase
  the site's content. This migration fixes that.

2. New column
- `reviews.user_id` (uuid, nullable, defaults to auth.uid()) — records which
  authenticated user wrote a review, so reviews can be moderated by their
  author. Existing rows keep user_id NULL and can only be managed by admins.

3. Helper function
- `public.is_admin()` (SECURITY DEFINER, STABLE): returns true when the current
  user has a profiles row with role = 'admin'. Used by all write policies.

4. Policy changes
- destinations, hotels, restaurants: SELECT stays public (anon + authenticated).
  INSERT / UPDATE / DELETE are now restricted to admins only.
- events, local_products: SELECT unchanged. INSERT / UPDATE / DELETE are now
  restricted to admins only (the previous "owner or admin" write access and
  the 'partner' role insert path are removed per request).
- bike_routes: adds admin-only INSERT / UPDATE / DELETE policies (previously
  no write policy existed, writes were already blocked by RLS).
- reviews: INSERT now authenticated-only and forces authorship
  (WITH CHECK auth.uid() = user_id); UPDATE / DELETE only for the review's
  author or an admin. SELECT stays public.
- profiles: adds a BEFORE INSERT/UPDATE trigger that blocks (self-service)
  changes to the `role` column unless the acting user is already an admin.
  On insert by a non-admin, role is forced to 'user'.

5. Grants
- anon keeps SELECT on all content tables; all write grants are revoked from
  anon. authenticated keeps write grants where a policy allows them.
- is_admin() is executable by authenticated only.
*/

-- ------------------------------------------------------------------
-- Helper: admin check
-- ------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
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

-- ------------------------------------------------------------------
-- Reviews: author column
-- ------------------------------------------------------------------
ALTER TABLE public.reviews ADD COLUMN IF NOT EXISTS user_id uuid DEFAULT auth.uid();

-- ------------------------------------------------------------------
-- destinations
-- ------------------------------------------------------------------
DROP POLICY IF EXISTS "dest_insert" ON public.destinations;
DROP POLICY IF EXISTS "dest_update" ON public.destinations;
DROP POLICY IF EXISTS "dest_delete" ON public.destinations;

CREATE POLICY "dest_insert_admin" ON public.destinations FOR INSERT
TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "dest_update_admin" ON public.destinations FOR UPDATE
TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "dest_delete_admin" ON public.destinations FOR DELETE
TO authenticated USING (public.is_admin());

REVOKE INSERT, UPDATE, DELETE ON public.destinations FROM anon;

-- ------------------------------------------------------------------
-- hotels
-- ------------------------------------------------------------------
DROP POLICY IF EXISTS "hotels_insert" ON public.hotels;
DROP POLICY IF EXISTS "hotels_update" ON public.hotels;
DROP POLICY IF EXISTS "hotels_delete" ON public.hotels;

CREATE POLICY "hotels_insert_admin" ON public.hotels FOR INSERT
TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "hotels_update_admin" ON public.hotels FOR UPDATE
TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "hotels_delete_admin" ON public.hotels FOR DELETE
TO authenticated USING (public.is_admin());

REVOKE INSERT, UPDATE, DELETE ON public.hotels FROM anon;

-- ------------------------------------------------------------------
-- restaurants
-- ------------------------------------------------------------------
DROP POLICY IF EXISTS "rest_insert" ON public.restaurants;
DROP POLICY IF EXISTS "rest_update" ON public.restaurants;
DROP POLICY IF EXISTS "rest_delete" ON public.restaurants;

CREATE POLICY "rest_insert_admin" ON public.restaurants FOR INSERT
TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "rest_update_admin" ON public.restaurants FOR UPDATE
TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "rest_delete_admin" ON public.restaurants FOR DELETE
TO authenticated USING (public.is_admin());

REVOKE INSERT, UPDATE, DELETE ON public.restaurants FROM anon;

-- ------------------------------------------------------------------
-- events
-- ------------------------------------------------------------------
DROP POLICY IF EXISTS "events_insert" ON public.events;
DROP POLICY IF EXISTS "events_update" ON public.events;
DROP POLICY IF EXISTS "events_delete" ON public.events;

CREATE POLICY "events_insert_admin" ON public.events FOR INSERT
TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "events_update_admin" ON public.events FOR UPDATE
TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "events_delete_admin" ON public.events FOR DELETE
TO authenticated USING (public.is_admin());

REVOKE INSERT, UPDATE, DELETE ON public.events FROM anon;

-- ------------------------------------------------------------------
-- local_products
-- ------------------------------------------------------------------
DROP POLICY IF EXISTS "products_insert" ON public.local_products;
DROP POLICY IF EXISTS "products_update" ON public.local_products;
DROP POLICY IF EXISTS "products_delete" ON public.local_products;

CREATE POLICY "products_insert_admin" ON public.local_products FOR INSERT
TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "products_update_admin" ON public.local_products FOR UPDATE
TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "products_delete_admin" ON public.local_products FOR DELETE
TO authenticated USING (public.is_admin());

REVOKE INSERT, UPDATE, DELETE ON public.local_products FROM anon;

-- ------------------------------------------------------------------
-- bike_routes
-- ------------------------------------------------------------------
CREATE POLICY "bike_insert_admin" ON public.bike_routes FOR INSERT
TO authenticated WITH CHECK (public.is_admin());
CREATE POLICY "bike_update_admin" ON public.bike_routes FOR UPDATE
TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "bike_delete_admin" ON public.bike_routes FOR DELETE
TO authenticated USING (public.is_admin());

REVOKE INSERT, UPDATE, DELETE ON public.bike_routes FROM anon;

-- ------------------------------------------------------------------
-- reviews
-- ------------------------------------------------------------------
DROP POLICY IF EXISTS "rev_insert" ON public.reviews;
DROP POLICY IF EXISTS "rev_update" ON public.reviews;
DROP POLICY IF EXISTS "rev_delete" ON public.reviews;

CREATE POLICY "rev_insert_own" ON public.reviews FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "rev_update_own_or_admin" ON public.reviews FOR UPDATE
TO authenticated
USING (auth.uid() = user_id OR public.is_admin())
WITH CHECK (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "rev_delete_own_or_admin" ON public.reviews FOR DELETE
TO authenticated
USING (auth.uid() = user_id OR public.is_admin());

REVOKE INSERT, UPDATE, DELETE ON public.reviews FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reviews TO authenticated;

-- ------------------------------------------------------------------
-- profiles: block self-service role changes
-- ------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.guard_profile_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.role IS DISTINCT FROM 'user' AND NOT public.is_admin() THEN
      NEW.role := 'user';
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    IF NEW.role IS DISTINCT FROM OLD.role AND NOT public.is_admin() THEN
      RAISE EXCEPTION 'Only admins can change the role of a profile';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_profile_role_trigger ON public.profiles;
CREATE TRIGGER guard_profile_role_trigger
BEFORE INSERT OR UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.guard_profile_role();
