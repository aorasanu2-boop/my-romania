/*
# Fix restaurant image URLs with verified Pexels photos

1. Data
- Updates image_url for all 15 restaurants with real, verified Pexels photo URLs.
- Previous URLs were guessed and returned 404, causing images not to load.
2. Security
- No schema or policy changes.
3. Important notes
- Each restaurant gets a unique image from Pexels (license-free, hotlinkable).
- Uses UPDATE with WHERE name = ... for idempotency.
*/

UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/29716501/pexels-photo-29716501.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Caru cu Bere';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/4623841/pexels-photo-4623841.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Hanul lui Manuc';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/11795612/pexels-photo-11795612.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Sergiana';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/29716496/pexels-photo-29716496.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Casa Tuder';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/33553123/pexels-photo-33553123.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Casa cu Zorele';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/29716503/pexels-photo-29716503.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Zorki';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/37128330/pexels-photo-37128330.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Roata';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/7491902/pexels-photo-7491902.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Casa Romaneasca';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/13037139/pexels-photo-13037139.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Beca cu Cartofi';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/9556512/pexels-photo-9556512.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Casa Veche';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/36734922/pexels-photo-36734922.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'La Ceaun';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Podul cu Fani';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Miorita';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/11795607/pexels-photo-11795607.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Spiridon Voda';
UPDATE restaurants SET image_url = 'https://images.pexels.com/photos/5305426/pexels-photo-5305426.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name = 'Vila Pandurilor';
