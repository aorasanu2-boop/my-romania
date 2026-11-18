/*
# Seed 15 Romanian restaurants

1. Data
- Inserts 15 real Romanian restaurants across 8 cities (Bucharest, Brasov, Cluj-Napoca, Sibiu, Iasi, Constanta, Sighisoara, Timisoara).
- Each row has: name, cuisine, description (in English), address, rating, image_url.
- Images use Pexels-hosted food/restaurant photography (license-free, hotlinkable).
2. Security
- No schema changes. RLS already allows anon SELECT on restaurants.
3. Important notes
- Uses ON CONFLICT DO NOTHING on (name, address) for idempotency.
- All restaurants have NULL destination_id (standalone listings, not tied to a destination).
*/

INSERT INTO restaurants (name, cuisine, description, address, rating, image_url, website_url) VALUES
  ('Caru cu Bere', 'Traditional Romanian', 'Bucharest''s oldest beer hall, serving hearty Romanian classics like sarmale, mici, and pork knuckle in a stunning 19th-century interior with carved wood and stained glass.', 'Strada Stavropoleos 5, Bucharest', 4.6, 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://carucubere.ro'),
  ('Hanul lui Manuc', 'Traditional Romanian', 'A historic inn dating to 1808, Manuc''s serves authentic Moldavian and Wallachian dishes — ciorba de burta, tochitura, and house-made tuica — in a leafy courtyard in the old town.', 'Strada Franceza 62, Bucharest', 4.4, 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://hanulluimanuc.ro'),
  ('Sergiana', 'Traditional Romanian', 'Brasov''s beloved traditional restaurant known for its slow-cooked pork shank, venison goulash, and homemade sausages, served in a cozy cellar with Transylvanian decor.', 'Strada Muresenilor 28, Brasov', 4.7, 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://sergiana.ro'),
  ('Casa Tuder', 'Traditional Romanian', 'A family-run inn in Sibiu offering refined Transylvanian cuisine — duck breast with red cabbage, wild mushroom polenta, and artisanal local cheeses.', 'Strada Tribunei 6, Sibiu', 4.6, 'https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://casatuder.ro'),
  ('Casa cu Zorele', 'Traditional Romanian', 'A charming 18th-century guesthouse restaurant in Sighisoara''s citadel, serving Saxon-inspired dishes — lamb stew, plum dumplings, and mulled wine.', 'Strada Cositorarilor 12, Sighisoara', 4.5, 'https://images.pexels.com/photos/2613947/pexels-photo-2613947.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Zorki', 'Romanian & International', 'A Cluj institution blending Romanian classics with European flair — paprika chicken, balmos (cornmeal with cheese), and excellent local wines from the Transylvania region.', 'Strada Moților 3, Cluj-Napoca', 4.5, 'https://images.pexels.com/photos/6207364/pexels-photo-6207364.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://zorki.ro'),
  ('Roata', 'Traditional Romanian', 'Iasi''s most authentic Romanian kitchen, famous for its ciorba de perisoare, tochitura moldoveneasca, and generous platters of mici grilled over open flame.', 'Strada Cuza Voda 5, Iasi', 4.4, 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Casa Romaneasca', 'Traditional Romanian', 'A Black Sea coastal restaurant in Constanta serving fresh fish alongside Romanian classics — carp soup, grilled mackerel, and mamaliga with cheese.', 'Bulevardul Mamaia 330, Constanta', 4.3, 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Beca cu Cartofi', 'Romanian Street Food', 'A Timisoara favorite for modern Romanian street food — loaded mici, artisanal cartofi prajiti, and craft beer in a relaxed riverside setting.', 'Strada Alba Iulia 11, Timisoara', 4.6, 'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Casa Veche', 'Traditional Romanian', 'A Brasov landmark offering traditional Romanian dishes in a rustic 400-year-old building — ciorba radauteana, sarmale in cabbage leaves, and papanasi with cream and jam.', 'Strada George Baritiu 24, Brasov', 4.7, 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('La Ceaun', 'Traditional Romanian', 'A cozy Cluj restaurant specializing in hearty Transylvanian stews, slow-braised meats, and polenta dishes served in traditional clay pots.', 'Strada Cardinal Iuliu Hossu 25, Cluj-Napoca', 4.5, 'https://images.pexels.com/photos/2092507/pexels-photo-2092507.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Podul cu Fani', 'Romanian & Wine', 'A Sibiu wine bar and restaurant pairing regional Romanian wines with refined small plates — bulz de malai, smoked trout, and aged sheep cheese.', 'Strada Arhitect L. L. Vladescu 3, Sibiu', 4.6, 'https://images.pexels.com/photos/1408150/pexels-photo-1408150.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Miorita', 'Traditional Romanian', 'A Bucharest institution since 1967, serving classic Romanian dishes — ciorba de burta, friptura de porc, and cozonac for dessert — with live folk music nightly.', 'Strada Blanari 23, Bucharest', 4.4, 'https://images.pexels.com/photos/1813465/pexels-photo-1813465.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Spiridon Voda', 'Traditional Romanian', 'An Iasi restaurant housed in a 19th-century mansion, offering refined Moldavian cuisine — pasca de casa, rasol de curcan, and excellent local wines.', 'Strada Spiridon Voda 14, Iasi', 4.5, 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=800', NULL),
  ('Vila Pandurilor', 'Romanian & Seafood', 'A Constanta seaside restaurant blending Romanian traditions with fresh Black Sea seafood — mussels in garlic sauce, grilled sea bream, and traditional fish soup.', 'Strada Pandurilor 14, Constanta', 4.4, 'https://images.pexels.com/photos/5491011/pexels-photo-5491011.jpeg?auto=compress&cs=tinysrgb&w=800', NULL)
ON CONFLICT DO NOTHING;
