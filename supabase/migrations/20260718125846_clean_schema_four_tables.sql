/*
# Clean schema reset — 4 new tables matching user spec

Drops the old complex JSONB-based destinations/hotels/restaurants/reviews tables
and replaces them with simple English text-field tables as specified.
Also drops separate ski_resorts, beaches, unesco_sites tables — these categories
are now unified into destinations via the category column.

1. New Tables
   - destinations: id, slug, name, category, county, region, description, image_url,
                   latitude, longitude, rating, opening_hours, website_url
   - hotels:       id, name, destination_id (FK), description, image_url, address,
                   rating, booking_url
   - restaurants:  id, name, destination_id (FK), cuisine, description, image_url,
                   address, rating, website_url
   - reviews:      id, destination_id (FK), user_name, rating, comment, created_at

2. Security — all public-read (tourism app), anon + authenticated write for reviews
*/

-- Drop old tables (seed/test data only, no user data at risk)
DROP TABLE IF EXISTS destinations CASCADE;
DROP TABLE IF EXISTS hotels CASCADE;
DROP TABLE IF EXISTS restaurants CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS ski_resorts CASCADE;
DROP TABLE IF EXISTS beaches CASCADE;
DROP TABLE IF EXISTS unesco_sites CASCADE;

-- ── destinations ─────────────────────────────────────────────────────────────
CREATE TABLE destinations (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         text UNIQUE NOT NULL,
  name         text NOT NULL,
  category     text NOT NULL,
  county       text,
  region       text NOT NULL,
  description  text,
  image_url    text,
  latitude     float8,
  longitude    float8,
  rating       float4 DEFAULT 4.5,
  opening_hours text,
  website_url  text,
  created_at   timestamptz DEFAULT now()
);

ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dest_select" ON destinations FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "dest_insert" ON destinations FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "dest_update" ON destinations FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "dest_delete" ON destinations FOR DELETE TO authenticated USING (true);

-- ── hotels ───────────────────────────────────────────────────────────────────
CREATE TABLE hotels (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name           text NOT NULL,
  destination_id uuid REFERENCES destinations(id) ON DELETE CASCADE,
  description    text,
  image_url      text,
  address        text,
  rating         float4 DEFAULT 4.0,
  booking_url    text,
  created_at     timestamptz DEFAULT now()
);

ALTER TABLE hotels ENABLE ROW LEVEL SECURITY;
CREATE POLICY "hotels_select" ON hotels FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "hotels_insert" ON hotels FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "hotels_update" ON hotels FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "hotels_delete" ON hotels FOR DELETE TO authenticated USING (true);

-- ── restaurants ───────────────────────────────────────────────────────────────
CREATE TABLE restaurants (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name           text NOT NULL,
  destination_id uuid REFERENCES destinations(id) ON DELETE CASCADE,
  cuisine        text,
  description    text,
  image_url      text,
  address        text,
  rating         float4 DEFAULT 4.0,
  website_url    text,
  created_at     timestamptz DEFAULT now()
);

ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rest_select" ON restaurants FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "rest_insert" ON restaurants FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "rest_update" ON restaurants FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "rest_delete" ON restaurants FOR DELETE TO authenticated USING (true);

-- ── reviews ───────────────────────────────────────────────────────────────────
CREATE TABLE reviews (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  destination_id uuid REFERENCES destinations(id) ON DELETE CASCADE,
  user_name      text NOT NULL DEFAULT 'Anonymous',
  rating         int CHECK (rating BETWEEN 1 AND 5),
  comment        text,
  created_at     timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rev_select" ON reviews FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "rev_insert" ON reviews FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "rev_update" ON reviews FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "rev_delete" ON reviews FOR DELETE TO authenticated USING (true);
