/*
# Add 8 Romanian Hiking Routes

1. Data Insertion
- Adds 8 new hiking routes to the `hiking_routes` table:
  1. Bușteni–Babele–Sfinxul (Bucegi Mountains, moderate)
  2. Bâlea Lake–Capra Lake (Făgăraș Mountains, moderate)
  3. Prăpăstiile Zărneștilor (Piatra Craiului, moderate)
  4. Poiana Pelegii–Bucura Lake (Retezat Mountains, moderate)
  5. Durău–Toaca Peak (Ceahlău Mountains, hard)
  6. Padiș–Cetățile Ponorului (Apuseni Mountains, moderate) — distinct from existing circuit
  7. Bușteni–Jepii Mici–Caraiman (Bucegi Mountains, hard)
  8. Negoiu Peak (Făgăraș Mountains, expert)
- All routes are approved=true and include localized name, short_desc, description (en/ro),
  difficulty, distance_km, elevation_m, duration_h, start_lat/lng, image_theme, region.
2. Security
- No schema changes. Existing RLS policy `public_read_hiking` applies.
*/

INSERT INTO hiking_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, start_lat, start_lng, image_theme, approved)
VALUES
-- 1. Bușteni–Babele–Sfinxul
(
  'busteni-babele-sfinxul',
  'muntenia',
  '{"en":"Bușteni–Babele–Sfinxul","ro":"Bușteni–Babele–Sfinxul"}'::jsonb,
  '{"en":"Classic Bucegi trail to the iconic Babele rock formations and Sphinx.","ro":"Traseu clasic în Bucegi spre formațiunile Babele și Sfinx."}'::jsonb,
  '{"en":"One of the most popular hiking trails in Romania, this route starts from Bușteni and climbs through the forest to the Bucegi Plateau. It reaches Babele, mushroom-shaped rock formations carved by wind and erosion, and the Sfinxul, a natural rock outcrop resembling a human face. The trail offers panoramic views over the Prahova Valley and the Carpathians. A cable car from Bușteni to Babele provides an alternative for those who prefer to descend rather than climb back.","ro":"Unul dintre cele mai populare trasee de drumeție din România, acest traseu pornește din Bușteni și urcă prin pădure spre Platoul Bucegi. Ajunge la Babele, formațiuni stâncoase în formă de ciupercă sculptate de vânt și eroziune, și la Sfinx, o stâncă naturală asemănătoare unui chip uman."}'::jsonb,
  'moderate', 8.0, 2206, 4.0, 45.4167, 25.5333, 'bucegi', true
),
-- 2. Bâlea Lake–Capra Lake
(
  'balea-lake-capra-lake',
  'transylvania',
  '{"en":"Bâlea Lake–Capra Lake","ro":"Lacul Bâlea–Lacul Capra"}'::jsonb,
  '{"en":"Glacial lakes and alpine scenery on the Transfăgărășan highway.","ro":"Lacuri glaciare și peisaj alpin pe șoseaua Transfăgărășan."}'::jsonb,
  '{"en":"This scenic trail connects two of the most beautiful glacial lakes in the Făgăraș Mountains. Starting at Bâlea Lake (2,034m), accessible via the famous Transfăgărășan highway, the trail climbs to the Capra Lake (2,232m) ridge. Along the way, hikers enjoy stunning views of the surrounding peaks, including Moldoveanu and Negoiu. The route is relatively short but at high altitude, so weather can change rapidly. Best hiked July–September when the Transfăgărășan is open.","ro":"Acest traseu pitoresc leagă două dintre cele mai frumoase lacuri glaciare din Munții Făgăraș. Pornind de la Lacul Bâlea (2.034m), accesibil prin faimoasa șosea Transfăgărășan, traseul urcă spre Lacul Capra (2.232m)."}'::jsonb,
  'moderate', 5.5, 2232, 3.0, 45.6333, 24.6333, 'fagaras', true
),
-- 3. Prăpăstiile Zărneștilor
(
  'prapastiile-zarnestilor',
  'transylvania',
  '{"en":"Prăpăstiile Zărneștilor","ro":"Prăpăstiile Zărneștilor"}'::jsonb,
  '{"en":"Dramatic limestone gorge in Piatra Craiului National Park.","ro":"Chei calcaroase dramatice în Parcul Național Piatra Craiului."}'::jsonb,
  '{"en":"Prăpăstiile Zărneștilor is a spectacular narrow gorge cutting through the western wall of Piatra Craiului. The trail follows a marked path through the gorge, with towering limestone walls rising over 200m on both sides. The route continues up toward the Curmătura cabin and connects to the main Piatra Craiului ridge trails. The gorge is cool and shaded, making it ideal for hot summer days. Watch for falling rocks in spring after heavy rain.","ro":"Prăpăstiile Zărneștilor este o cheie spectaculoasă care străpunge peretele vestic al Pietrei Craiului. Traseul urmează un drum marcat prin chei, cu pereți calcaroși care se ridică la peste 200m pe ambele părți."}'::jsonb,
  'moderate', 7.0, 1450, 3.5, 45.5333, 25.3833, 'karst', true
),
-- 4. Poiana Pelegii–Bucura Lake
(
  'poiana-pelegii-bucura-lake',
  'oltenia',
  '{"en":"Poiana Pelegii–Bucura Lake","ro":"Poiana Pelegii–Lacul Bucura"}'::jsonb,
  '{"en":"Largest glacial lake in Romania in the Retezat National Park.","ro":"Cel mai mare lac glaciar din România în Parcul Național Retezat."}'::jsonb,
  '{"en":"This trail in the Retezat National Park leads to Bucura Lake, the largest glacial lake in Romania at 8.9 hectares. Starting from Poiana Pelegii, the route ascends through alpine meadows with views of the Retezat peaks. The area is part of a UNESCO site and home to chamois, marmots, and golden eagles. The trail is well-marked and passes several smaller glacial lakes along the way. Permits are required to enter the scientific reserve.","ro":"Acest traseu din Parcul Național Retezat duce spre Lacul Bucura, cel mai mare lac glaciar din România cu 8,9 hectare. Zona face parte dintr-un sit UNESCO."}'::jsonb,
  'moderate', 10.0, 2048, 5.0, 45.3667, 22.8500, 'retezat', true
),
-- 5. Durău–Toaca Peak
(
  'durau-toaca-peak',
  'moldova',
  '{"en":"Durău–Toaca Peak","ro":"Durău–Vârful Toaca"}'::jsonb,
  '{"en":"Sacred mountain of Romania with panoramic summit views.","ro":"Muntele sacru al României cu priveliști panoramice de pe vârf."}'::jsonb,
  '{"en":"Ceahlău Massif is considered the sacred mountain of Romania, linked to the Dacian god Zalmoxis. This trail starts from the Durău resort and climbs through dense forest to the Toaca Peak (1,904m), the highest point of Ceahlău. Near the summit, the trail passes the Duruitoarea waterfall and the Dochia meteorological station. On clear days, the summit offers views stretching to the Carpathians in every direction. The mountain has a unique pyramid-like shape, and twice a year the sunset aligns perfectly behind it as seen from Durău.","ro":"Munții Ceahlău sunt considerați muntele sacru al României, legat de zeul dacic Zalmoxis. Traseul pornește din stațiunea Durău și urcă prin pădure densă spre Vârful Toaca (1.904m)."}'::jsonb,
  'hard', 12.0, 1904, 7.0, 46.9500, 25.9500, 'ceahlau', true
),
-- 6. Padiș–Cetățile Ponorului
(
  'padis-cetatile-ponorului',
  'crisana',
  '{"en":"Padiș–Cetățile Ponorului","ro":"Padiș–Cetățile Ponorului"}'::jsonb,
  '{"en":"Karst wonderland in the heart of the Apuseni Mountains.","ro":"Tărâm carstic în inima Munților Apuseni."}'::jsonb,
  '{"en":"Starting from the Padiș tourist center, this trail leads to one of the most impressive karst complexes in Europe. Cetățile Ponorului (Fortresses of Ponor) is a massive natural amphitheater with three circular depressions surrounded by 150m-high limestone walls. The route passes through the Galbena Valley and the Ponor Cave entrance. The area is rich in endemic flora and fauna, and the trail is well-marked with blue triangles. Best visited May–October.","ro":"Pornind de la centrul turistic Padiș, acest traseu duce spre unul dintre cele mai impresionante complexe carstice din Europa. Cetățile Ponorului este un amfiteatru natural masiv cu trei depresiuni circulare înconjurate de pereți calcaroși de 150m."}'::jsonb,
  'moderate', 11.0, 1300, 5.0, 46.5667, 22.7833, 'karst', true
),
-- 7. Bușteni–Jepii Mici–Caraiman
(
  'busteni-jepii-mici-caraiman',
  'muntenia',
  '{"en":"Bușteni–Jepii Mici–Caraiman","ro":"Bușteni–Jepii Mici–Caraiman"}'::jsonb,
  '{"en":"Steep climb to the Caraiman Cross and dramatic Bucegi cliffs.","ro":"Urcare abruptă spre Crucea Caraiman și falezele dramatice Bucegi."}'::jsonb,
  '{"en":"This challenging trail starts from Bușteni and ascends via the Jepii Mici valley, a steep and scenic route through forest and alpine terrain. It reaches the Caraiman Peak (2,284m) where the Heroes Cross (Crucea Eroilor) stands — a 28m tall cross erected in 1928 on the cliff edge, visible from the entire Prahova Valley. The trail offers dramatic views of the vertical Caraiman walls. The climb is demanding with significant elevation gain over a short distance, suitable for experienced hikers.","ro":"Acest traseu provocator pornește din Bușteni și urcă pe valea Jepii Mici, o rută abruptă și pitorească prin pădure și teren alpin. Ajunge la Vârful Caraiman (2.284m) unde se află Crucea Eroilor — o cruce de 28m înălțime ridicată în 1928."}'::jsonb,
  'hard', 7.5, 2284, 5.0, 45.4167, 25.5333, 'bucegi', true
),
-- 8. Negoiu Peak
(
  'negoiu-peak',
  'transylvania',
  '{"en":"Negoiu Peak","ro":"Vârful Negoiu"}'::jsonb,
  '{"en":"Romania\u2019s second-highest peak, a demanding alpine ascent.","ro":"Al doilea vârf ca înălțime din România, o ascensiune alpină exigentă."}'::jsonb,
  '{"en":"At 2,535m, Negoiu is the second-highest peak in Romania after Moldoveanu. This demanding trail starts from the Bâlea Lake area and follows the ridge toward Negoiu, traversing the Șerbota Peak and the Călțun Lake. The final section involves exposed ridge walking with some light scrambling. The Călțun refuge (2,100m) is the highest mountain shelter in Romania. This route is for experienced hikers only and should not be attempted in bad weather or before July when snow may still cover the ridge. The views from the summit span the entire Făgăraș range.","ro":"La 2.535m, Negoiu este al doilea vârf ca înălțime din România după Moldoveanu. Acest traseu exigent pornește din zona Lacul Bâlea și urmează creasta spre Negoiu."}'::jsonb,
  'expert', 14.0, 2535, 9.0, 45.6333, 24.6333, 'fagaras', true
)
ON CONFLICT (slug) DO NOTHING;
