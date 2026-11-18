/*
# Destinations v2 — Expand Schema

## Changes
1. Expand the `category` CHECK constraint to include 5 new values:
   national-park, lake, cave, waterfall, unesco

2. Add 5 new columns to `destinations`:
   - county       (text)  — Romanian județ / county name
   - opening_hours (text) — Human-readable opening schedule
   - nearby_hotels (jsonb DEFAULT '[]') — [{name, stars, price_tier}]
   - nearby_restaurants (jsonb DEFAULT '[]') — [{name, cuisine, price_tier}]
   - image_url     (text) — Direct photo URL

## Notes
- Uses a DO block to drop the existing category check constraint by name (regardless of auto-generated name).
- All column additions are idempotent with IF NOT EXISTS.
- No RLS or policy changes — existing policies remain in place.
*/

-- 1. Drop the existing category CHECK constraint (auto-named by Postgres)
DO $$
DECLARE v_conname text;
BEGIN
  SELECT conname INTO v_conname
  FROM pg_constraint
  WHERE conrelid = 'public.destinations'::regclass
    AND contype = 'c'
    AND conname ILIKE '%category%'
  LIMIT 1;
  IF v_conname IS NOT NULL THEN
    EXECUTE format('ALTER TABLE destinations DROP CONSTRAINT %I', v_conname);
  END IF;
END $$;

-- 2. Add the expanded category constraint
ALTER TABLE destinations
  ADD CONSTRAINT destinations_category_check
  CHECK (category = ANY (ARRAY[
    'castle','mountain','city','danube-delta','seaside','monastery',
    'national-park','lake','cave','waterfall','unesco','ski','beach'
  ]));

-- 3. Add new columns (idempotent)
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS county          text;
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS opening_hours  text;
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS nearby_hotels  jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS nearby_restaurants jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS image_url      text;
