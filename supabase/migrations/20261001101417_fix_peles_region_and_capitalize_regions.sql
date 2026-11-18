/*
# Fix Peles Castle region and capitalize Transylvania

1. Data changes
- Peles Castle: region changed from 'transylvania' to 'muntenia' (Sinaia is in Prahova, Muntenia).
- All destinations with region 'transylvania' updated to 'Transylvania' (capitalized).
- All other regions also capitalized for consistency.
2. Security
- No schema or policy changes.
3. Important notes
- Only updates the `region` text column, no structural changes.
- Idempotent: UPDATE with WHERE clauses.
*/

UPDATE destinations SET region = 'muntenia' WHERE slug = 'peles-castle' AND region = 'transylvania';
UPDATE destinations SET region = 'Transylvania' WHERE region = 'transylvania';
UPDATE destinations SET region = 'Moldova' WHERE region = 'moldova';
UPDATE destinations SET region = 'Muntenia' WHERE region = 'muntenia';
UPDATE destinations SET region = 'Oltenia' WHERE region = 'oltenia';
UPDATE destinations SET region = 'Banat' WHERE region = 'banat';
UPDATE destinations SET region = 'Crisana' WHERE region = 'crisana';
UPDATE destinations SET region = 'Maramureș' WHERE region = 'maramures';
UPDATE destinations SET region = 'Dobrogea' WHERE region = 'dobrogea';
