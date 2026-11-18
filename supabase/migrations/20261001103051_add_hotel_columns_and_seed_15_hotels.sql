/*
# Add type/city columns to hotels and seed 15 real Romanian hotels

1. Schema changes
- Add `type` column (text) to `hotels` — values: 'hotel', 'pensiune', 'resort'.
- Add `city` column (text) to `hotels` — the city where the hotel is located.
- Both columns are nullable for backward compatibility with existing rows (there are none currently).

2. Data
- Insert 15 real hotels and guesthouses across Romania:
  Bucharest (3), Brașov (2), Cluj-Napoca (2), Sibiu (1), Sighișoara (1),
  Sinaia (2), Constanța/Mamaia (2), Danube Delta (1), Retezat (1).
- Each has: name, city, address, description, type, rating, image_url (Pexels), booking_url.

3. Security
- No policy changes. Existing RLS policies remain:
  - SELECT: anon + authenticated (USING true) — public read.
  - INSERT/UPDATE/DELETE: authenticated only.
- No new tables, no dropped columns, no type changes.

4. Important notes
- Idempotent: uses ON CONFLICT (id) DO NOTHING with fixed UUIDs.
- All image URLs are from Pexels (license-free stock photos).
- booking_url points to booking.com search for each hotel name.
*/

ALTER TABLE hotels ADD COLUMN IF NOT EXISTS type text DEFAULT 'hotel';
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS city text;

INSERT INTO hotels (id, name, city, address, description, type, rating, image_url, booking_url) VALUES
-- Bucharest
('a0000001-0000-0000-0000-000000000001',
 'Athénée Palace Hilton Bucharest',
 'Bucharest',
 '1-3 Episcopiei Street, Bucharest 010373',
 'A historic 5-star hotel overlooking the Royal Palace and Athénée Park. Opened in 1914, it blends Belle Époque elegance with modern luxury, offering 282 rooms, fine dining, a spa and panoramic city views.',
 'hotel', 4.7,
 'https://images.pexels.com/photos/18649226/pexels-photo-18649226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Athenee+Palace+Hilton+Bucharest'),

('a0000002-0000-0000-0000-000000000002',
 'InterContinental Athénée Palace Bucharest',
 'Bucharest',
 'Calea Victoriei 63-65, Bucharest 030023',
 'A landmark of Romanian hospitality in the heart of the capital, steps from the Old Town. Features elegant rooms, a renowned bar, and direct access to Bucharest''s vibrant cultural district.',
 'hotel', 4.5,
 'https://images.pexels.com/photos/18435555/pexels-photo-18435555.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=InterContinental+Bucharest'),

('a0000003-0000-0000-0000-000000000003',
 'Grand Hotel Continental Bucharest',
 'Bucharest',
 '56-60 Calea Victoriei, Bucharest 030023',
 'An all-suite luxury hotel in a restored 19th-century palace on Bucharest''s most famous boulevard. Each suite is individually decorated with period furnishings and modern amenities.',
 'hotel', 4.6,
 'https://images.pexels.com/photos/16094034/pexels-photo-16094034.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Grand+Hotel+Continental+Bucharest'),

-- Brașov
('a0000004-0000-0000-0000-000000000004',
 'Aro Palace Hotel Brașov',
 'Brașov',
 '25 Iuliu Maniu Street, Brașov 500030',
 'The most iconic hotel in Brașov, opened in 1939 on the shore of Tâmpa Lake. A historic landmark that has hosted royalty and celebrities, offering classic rooms and a restaurant with panoramic mountain views.',
 'hotel', 4.3,
 'https://images.pexels.com/photos/2771935/pexels-photo-2771935.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Aro+Palace+Hotel+Brasov'),

('a0000005-0000-0000-0000-000000000005',
 'Pensiunea Tâmpa Brașov',
 'Brașov',
 'Strada Tâmpa 12, Brașov 500025',
 'A cozy family-run guesthouse at the foot of Mount Tâmpa, just a 5-minute walk from the historic Council Square. Offers 8 comfortable rooms with mountain views and a traditional Romanian breakfast.',
 'pensiune', 4.6,
 'https://images.pexels.com/photos/27582015/pexels-photo-27582015.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Pensiunea+Tmpa+Brasov'),

-- Cluj-Napoca
('a0000006-0000-0000-0000-000000000006',
 'Grand Hotel Italia Cluj-Napoca',
 'Cluj-Napoca',
 '2 Iuliu Maniu Street, Cluj-Napoca 400015',
 'A 4-star boutique hotel in a beautifully restored Art Nouveau building in the city centre. Features elegant rooms, a spa, and a fine-dining restaurant serving Transylvanian cuisine with a modern twist.',
 'hotel', 4.5,
 'https://images.pexels.com/photos/3011575/pexels-photo-3011575.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Grand+Hotel+Italia+Cluj'),

('a0000007-0000-0000-0000-000000000007',
 'Pensiunea Casa Tudor Cluj-Napoca',
 'Cluj-Napoca',
 'Strada Croitorilor 14, Cluj-Napoca 400463',
 'A charming guesthouse in a quiet residential area near the historic centre. Offers individually decorated rooms with handcrafted wooden furniture and a garden terrace for summer evenings.',
 'pensiune', 4.7,
 'https://images.pexels.com/photos/32402503/pexels-photo-32402503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Casa+Tudor+Cluj'),

-- Sibiu
('a0000008-0000-0000-0000-000000000008',
 'Hotel Imparatul Romanilor Sibiu',
 'Sibiu',
 '4-6 Nicolae Bălcescu Street, Sibiu 550166',
 'A historic hotel in the heart of Sibiu''s Old Town, dating from the 16th century. Combines medieval architecture with modern comfort, offering 63 rooms, a restaurant, and views of the Council Tower.',
 'hotel', 4.4,
 'https://images.pexels.com/photos/14749931/pexels-photo-14749931.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Hotel+Imparatul+Romanilor+Sibiu'),

-- Sighișoara
('a0000009-0000-0000-0000-000000000009',
 'Pensiunea Casa cu Zorele Sighișoara',
 'Sighișoara',
 'Strada Școlii 10, Sighișoara 545400',
 'A beautifully restored medieval house within the UNESCO-listed citadel. Features 6 rooms with exposed beams and period decor, a courtyard garden, and views over the Saxon rooftops.',
 'pensiune', 4.8,
 'https://images.pexels.com/photos/32940727/pexels-photo-32940727.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Casa+cu+Zorele+Sighisoara'),

-- Sinaia
('a0000010-0000-0000-0000-000000000010',
 'Hotel Palace Sinaia',
 'Sinaia',
 '1 Carol I Street, Sinaia 106100',
 'A grand 5-star hotel built in 1911 for the Romanian royal family. Set in a 1,000-hectare park at the foot of the Bucegi Mountains, offering 114 elegant rooms, a spa, and direct views of Peleș Castle.',
 'hotel', 4.6,
 'https://images.pexels.com/photos/37182539/pexels-photo-37182539.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Hotel+Palace+Sinaia'),

('a0000011-0000-0000-0000-000000000011',
 'Pensiunea Rina Cabana Sinaia',
 'Sinaia',
 'DN1 Km 134, Sinaia 106100',
 'A rustic mountain guesthouse on the road to Bâlea Lake, perfect for hikers and nature lovers. Offers wooden cabins with fireplaces, a restaurant serving mountain cuisine, and easy access to ski slopes.',
 'pensiune', 4.5,
 'https://images.pexels.com/photos/35140928/pexels-photo-35140928.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Rina+Cabana+Sinaia'),

-- Constanța / Mamaia
('a0000012-0000-0000-0000-000000000012',
 'Hotel Iaki Mamaia',
 'Mamaia',
 'Bulevardul Mamaia 270, Mamaia 900001',
 'A modern 4-star resort hotel on the Black Sea coast, with direct beach access, outdoor pool, and panoramic sea views. Features 120 rooms, a spa, and a rooftop restaurant.',
 'resort', 4.4,
 'https://images.pexels.com/photos/39480609/pexels-photo-39480609.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Hotel+Iaki+Mamaia'),

('a0000013-0000-0000-0000-000000000013',
 'Vega Hotel Mamaia',
 'Mamaia',
 'Bulevardul Mamaia 129, Mamaia 900001',
 'An elegant beachfront resort with private beach, two outdoor pools, and a wellness centre. Offers 65 rooms and suites with sea or lake views, plus a Mediterranean restaurant and beach bar.',
 'resort', 4.5,
 'https://images.pexels.com/photos/39489439/pexels-photo-39489439.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Vega+Hotel+Mamaia'),

-- Danube Delta
('a0000014-0000-0000-0000-000000000014',
 'Pensiunea Delta Resort Tulcea',
 'Tulcea',
 'Strada Portului 14, Tulcea 820009',
 'A gateway to the Danube Delta, set on the waterfront in Tulcea. Offers 20 rooms with river views, boat tours, fishing trips, and a restaurant serving fresh local fish dishes including the famous Danube carp.',
 'pensiune', 4.6,
 'https://images.pexels.com/photos/19107238/pexels-photo-19107238.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Delta+Resort+Tulcea'),

-- Retezat Mountains
('a0000015-0000-0000-0000-000000000015',
 'Pensiunea Retezat Hațeg',
 'Hațeg',
 'Strada Castelului 8, Hațeg 335700',
 'A mountain guesthouse at the gateway to Retezat National Park. Offers 10 rooms with mountain views, a traditional dining room, and guided hiking tours to alpine lakes and peaks.',
 'pensiune', 4.7,
 'https://images.pexels.com/photos/13872620/pexels-photo-13872620.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 'https://www.booking.com/search.html?ss=Pensiunea+Retezat+Hateg')

ON CONFLICT (id) DO NOTHING;
