/*
# Content accuracy fixes (full site audit, Nov 2026)

1. Destinations: historical errors (Bran, Râșnov, Rupea, Suceava), wrong
   regions (Prahova ski resorts are in Muntenia), Caraiman Cross height,
   wrong image for Poiana Brașov, wrong category for Valea Doftanei,
   English descriptions for Peleș / Paltinu / Valea Doftanei, county of the
   beech forests, capitalisation of Alburnus Maior.
2. Events: George Enescu Festival has no 2026 edition (held in odd years).
   Hidden (approved = false), not deleted.
3. Products: Maramureș gate wording, Arpășel honey region (Bihor).
4. Bike routes: Via Transilvanica is about 1,400 km; Alma Vii is not
   UNESCO-listed; Danube Delta is Europe's second-largest delta.
5. Hotels: Athénée Palace listed twice (same hotel, now InterContinental);
   Aro Palace description and address.

No schema or security changes. Every statement is safe to re-run.
*/

-- ── 1. Destinations ─────────────────────────────────────────────────────────

UPDATE destinations SET description =
 'The castle most often linked to the Dracula legend, perched on a rocky bluff at the Bran pass. It was built in 1377–1388 by the Saxons of Brașov as a fortress and customs post between Transylvania and Wallachia, and in the 20th century became a residence of Queen Marie of Romania. Today it is a museum with period furniture and exhibits on its history.'
WHERE slug = 'bran-castle';

UPDATE destinations SET description =
 'A picturesque peasant fortress on a rocky hill with sweeping views of the Bârsa Depression. First recorded in the 14th century, it was built and maintained by the local community as a refuge during Tatar and other invasions. Offers stunning panoramas of the surrounding mountains.'
WHERE slug = 'rasnov-citadel';

UPDATE destinations SET description =
 'One of Romania''s oldest archaeological sites, with traces of habitation going back to prehistoric times. The medieval citadel, extensively restored in 2013, sits on a basalt outcrop and offers panoramic views across Transylvania and the Saxon villages below.'
WHERE slug = 'rupea-citadel';

UPDATE destinations SET description =
 'The Seat Fortress of Suceava stands in the city that was the capital of the Principality of Moldavia from the late 14th century until 1565. Strengthened by Stephen the Great, it became a symbol of Moldavian independence and resilience.'
WHERE slug = 'suceava-fortress';

UPDATE destinations SET region = 'Muntenia'
WHERE slug IN ('sinaia-ski', 'azuga-ski', 'busteni-ski');

UPDATE destinations SET description =
 'A mountain resort with cable car access to the Bucegi Plateau. The Heroes'' Cross on Caraiman, about 36m tall and lit at night, can be seen from the town. An excellent starting point for hiking in Bucegi Natural Park.'
WHERE slug = 'busteni-ski';

-- Poiana Brașov was showing the Predeal photo; use the generic mountain image.
UPDATE destinations SET image_url = '/images/carpathians.jpg'
WHERE slug = 'poiana-brasov' AND image_url = '/images/predeal-ski.jpg';

UPDATE destinations SET description = replace(description, '(alburnus maior)', '(Alburnus Maior)')
WHERE slug = 'rosia-montana';

UPDATE destinations SET county = 'Maramureș / Brașov / Caraș-Severin'
WHERE slug = 'beech-forests';

UPDATE destinations SET description =
 'A Neo-Renaissance masterpiece built between 1873 and 1914 as the summer residence of Romania''s royal family. Set in Sinaia, Prahova County, the castle has around 160 rooms richly decorated with European art, carved wood, stained glass and weapons collections. It is one of the most beautiful castles in Europe and the main attraction of the Prahova Valley.'
WHERE slug = 'peles-castle';

UPDATE destinations SET description =
 'Paltinu Dam is an arch dam on the Doftana River, a tributary of the Prahova, in the Doftana Valley north of Câmpina. Completed in the early 1970s and about 108 metres high, it holds back Paltinu Lake, surrounded by forested mountain slopes. The area is popular for walks, fishing and picnics, and is an easy trip from Ploiești and Bucharest. The road along the lake offers wide views over the water and the mountains.'
WHERE slug = 'barajul-paltinu';

UPDATE destinations SET category = 'mountain', description =
 'The Doftana Valley is a quiet mountain valley in Prahova County, between the Prahova Valley and the Brașov area. The Doftana River flows through a wild valley with clear water and dense beech and conifer forests, home to deer, bears and many birds of prey. Marked trails lead into the surrounding mountains, with views over the valley. It is ideal for hiking, mountain biking, wildlife watching and nature photography, and a good choice for anyone looking for peace away from the busy Prahova Valley, about two hours from Bucharest.'
WHERE slug = 'valea-doftanei';

-- ── 2. Events ───────────────────────────────────────────────────────────────

UPDATE events SET approved = false WHERE slug = 'george-enescu';

-- ── 3. Local products ───────────────────────────────────────────────────────

UPDATE local_products SET
  name = jsonb_set(name, '{ro}', '"Poartă maramureșeană"'),
  short_desc = jsonb_set(short_desc, '{ro}', '"Poartă sculptată manual din lemn de stejar."')
WHERE slug = 'maramures-gate';

UPDATE local_products SET
  region = 'Bihor',
  short_desc = jsonb_set(jsonb_set(short_desc,
    '{ro}', '"Miere poliflorală din satul Arpășel, Bihor."'),
    '{en}', '"Polyfloral honey from the village of Arpășel, Bihor."')
WHERE slug = 'honey-arpsel';

-- ── 4. Bike routes ──────────────────────────────────────────────────────────

UPDATE bike_routes SET
  distance_km = 1400,
  duration_h = 140,
  short_desc = '{"en":"About 1,400 km across Romania, from Putna to Drobeta-Turnu Severin.","ro":"Aproximativ 1.400 km prin România, de la Putna la Drobeta-Turnu Severin."}',
  description = '{"en":"Via Transilvanica is often called Romania''s Camino de Santiago — a marked long-distance route of about 1,400 km linking Putna Monastery in Bucovina to Drobeta-Turnu Severin on the Danube, crossing Transylvania on the way. Much of it can be cycled on country roads and tracks, through villages, vineyards and past fortified churches and fortresses. Some sections are rough, so a gravel or mountain bike is recommended.","ro":"Via Transilvanica este numită adesea Camino de Santiago al României — un traseu marcat de aproximativ 1.400 km între Mănăstirea Putna și Drobeta-Turnu Severin, care traversează Transilvania. Mare parte din traseu se poate parcurge cu bicicleta, pe drumuri de țară, prin sate și podgorii, pe lângă biserici fortificate și cetăți."}'
WHERE slug = 'via-transilvanica-bike';

UPDATE bike_routes SET description = replace(description::text,
  'Viscri, Biertan, Alma Vii, and Saschiz — each protected by UNESCO-listed fortified churches.',
  'Viscri, Biertan, Alma Vii and Saschiz — known for their fortified churches, several of them UNESCO-listed (Viscri, Biertan, Saschiz).')::jsonb
WHERE slug = 'saxon-villages-circuit';

UPDATE bike_routes SET
  description = replace(description::text, 'Europe''s largest and best-preserved', 'Europe''s second-largest and best-preserved')::jsonb,
  short_desc = replace(short_desc::text, 'Europe''s largest and best-preserved', 'Europe''s second-largest and best-preserved')::jsonb
WHERE description::text LIKE '%Europe''s largest and best-preserved%'
   OR short_desc::text LIKE '%Europe''s largest and best-preserved%';

-- ── 5. Hotels ───────────────────────────────────────────────────────────────

-- The former Athénée Palace Hilton is now the InterContinental Athénée Palace:
-- keep one listing.
DELETE FROM hotels WHERE id = 'a0000001-0000-0000-0000-000000000001';

UPDATE hotels SET address = 'Strada Episcopiei 1-3, Bucharest'
WHERE id = 'a0000002-0000-0000-0000-000000000002';

UPDATE hotels SET
  address = 'Bulevardul Eroilor 27, Brașov',
  description = 'A historic landmark hotel in the centre of Brașov, on Bulevardul Eroilor, a short walk from the Old Town and Council Square, with views towards Tâmpa Mountain.'
WHERE id = 'a0000004-0000-0000-0000-000000000004';
