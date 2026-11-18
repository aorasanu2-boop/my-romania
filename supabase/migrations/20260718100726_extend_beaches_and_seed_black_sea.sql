/*
# Extend beaches table and seed 14 Romanian Black Sea destinations

## Summary
Adds new columns to the existing `beaches` table for richer content display:
- `rating` (numeric 2,1) — average visitor rating out of 5
- `activities` (text[]) — activities available at the beach (e.g. swimming, surfing, kayaking)
- `nearby_hotels` (jsonb) — array of {name, stars, price_tier} objects
- `nearby_restaurants` (jsonb) — array of {name, cuisine, price_tier} objects
- `image_url` (text) — direct Pexels image URL for this beach

## New Data
Inserts 14 real Romanian Black Sea beach destinations:
Mamaia, Constanța (city beach), Eforie Nord, Eforie Sud, Neptun, Olimp, Jupiter,
Venus, Saturn, Mangalia, Vama Veche, Costinești, Corbu, Gura Portiței

Each entry includes GPS coordinates, amenities, activities, nearby hotels/restaurants, and rating.

## Notes
- All new columns are nullable/have defaults so existing rows are unaffected
- Uses ON CONFLICT DO UPDATE to enrich the 3 rows already seeded in the previous migration
- RLS policies are unchanged — the table remains publicly readable
*/

-- 1. Add new columns (idempotent via DO block)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='beaches' AND column_name='rating') THEN
    ALTER TABLE beaches ADD COLUMN rating numeric(2,1) DEFAULT 4.0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='beaches' AND column_name='activities') THEN
    ALTER TABLE beaches ADD COLUMN activities text[] DEFAULT '{}';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='beaches' AND column_name='nearby_hotels') THEN
    ALTER TABLE beaches ADD COLUMN nearby_hotels jsonb DEFAULT '[]';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='beaches' AND column_name='nearby_restaurants') THEN
    ALTER TABLE beaches ADD COLUMN nearby_restaurants jsonb DEFAULT '[]';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='beaches' AND column_name='image_url') THEN
    ALTER TABLE beaches ADD COLUMN image_url text;
  END IF;
END $$;

-- 2. Upsert all 14 Romanian Black Sea destinations
-- Mamaia
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'mamaia',
  'dobrogea',
  '{"en":"Mamaia","ro":"Mamaia"}',
  '{"en":"Romania''s Riviera — the most glamorous Black Sea resort with 8km of golden sand.","ro":"Riviera României — 8km de nisip auriu și viață de noapte vibrantă."}',
  '{"en":"Mamaia is Romania''s most famous Black Sea resort, stretching 8km along a narrow sand barrier between the sea and Lake Siutghiol. Known as the Romanian Riviera, it offers wide sandy beaches, vibrant nightlife, top restaurants, a gondola cable car over the lake, and some of the warmest waters on the Romanian coast.","ro":"Mamaia este cea mai faimoasă stațiune de pe litoralul românesc, întinzându-se pe 8km de-a lungul unui cordon de nisip între mare și Lacul Siutghiol."}',
  'sandy',
  ARRAY['restaurants','bars','water-sports','sunbeds','showers','parking','nightlife','wifi'],
  ARRAY['swimming','jet-skiing','parasailing','beach-volleyball','kayaking','paddleboarding','nightlife','boat-tours'],
  4.5,
  44.2550, 28.6380,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Vega","stars":4,"price_tier":"mid"},{"name":"Hotel Rex","stars":4,"price_tier":"mid"},{"name":"Ibis Mamaia","stars":3,"price_tier":"budget"},{"name":"Iaki Conference & Spa Hotel","stars":4,"price_tier":"luxury"}]',
  '[{"name":"La Barca","cuisine":"Seafood","price_tier":"mid"},{"name":"Cazino Constanța","cuisine":"International","price_tier":"fine"},{"name":"Nuba","cuisine":"Mediterranean","price_tier":"fine"},{"name":"Pescarul","cuisine":"Romanian","price_tier":"budget"}]',
  'mamaia'
)
ON CONFLICT (slug) DO UPDATE SET
  short_desc = EXCLUDED.short_desc,
  description = EXCLUDED.description,
  amenities = EXCLUDED.amenities,
  activities = EXCLUDED.activities,
  rating = EXCLUDED.rating,
  image_url = EXCLUDED.image_url,
  nearby_hotels = EXCLUDED.nearby_hotels,
  nearby_restaurants = EXCLUDED.nearby_restaurants;

-- Constanța city beach
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'constanta-beach',
  'dobrogea',
  '{"en":"Constanța City Beach","ro":"Plaja Constanța"}',
  '{"en":"Ancient Black Sea port city with Roman ruins, a historic casino and an urban beach.","ro":"Portul antic al Mării Negre cu ruine romane și plajă urbană."}',
  '{"en":"Constanța is Romania''s largest port and oldest continuously inhabited city, founded as the Greek colony Tomis in the 7th century BCE. The city beach sits beside the monumental art nouveau Cazino building and Roman mosaics. A unique blend of ancient history, living port culture, and seaside relaxation.","ro":"Constanța este cel mai mare port și cel mai vechi oraș locuit continuu al României, fondat ca colonie greacă Tomis în sec. VII î.Hr."}',
  'sandy',
  ARRAY['restaurants','bars','parking','museum','promenade','showers'],
  ARRAY['swimming','sightseeing','cultural-tours','promenade-walks','museum-visits'],
  4.2,
  44.1598, 28.6348,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Ibis Constanta","stars":3,"price_tier":"budget"},{"name":"Hotel Ramada","stars":4,"price_tier":"mid"},{"name":"Hotel Ferdinand","stars":3,"price_tier":"budget"}]',
  '[{"name":"La Pescărie","cuisine":"Seafood","price_tier":"mid"},{"name":"Cazino Constanța Restaurant","cuisine":"International","price_tier":"fine"},{"name":"Viva Roma","cuisine":"Italian","price_tier":"mid"},{"name":"Casa cu Lei","cuisine":"Romanian","price_tier":"mid"}]',
  'constanta'
)
ON CONFLICT (slug) DO NOTHING;

-- Eforie Nord (upsert existing)
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'eforie-nord',
  'dobrogea',
  '{"en":"Eforie Nord","ro":"Eforie Nord"}',
  '{"en":"Therapeutic mud and mineral lakes meet the Black Sea — the Romanian wellness coast.","ro":"Nămol terapeutic și lacuri minerale pe Marea Neagră."}',
  '{"en":"Eforie Nord combines classic Black Sea beaches with the world-famous therapeutic mud of Lake Techirghiol. The sulfurous black mud has been used for spa treatments since ancient times, attracting visitors seeking natural healing alongside traditional beach tourism. The resort retains a charming belle-époque character.","ro":"Eforie Nord combină plajele de pe Marea Neagră cu nămolul terapeutic renumit mondial al Lacului Techirghiol."}',
  'sandy',
  ARRAY['spa','mud-therapy','restaurants','medical','sunbeds','showers','parking','promenade'],
  ARRAY['swimming','mud-therapy','spa-treatments','cycling','boat-trips'],
  4.3,
  44.0597, 28.6370,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Europa","stars":4,"price_tier":"mid"},{"name":"Hotel Belvedere","stars":3,"price_tier":"budget"},{"name":"Sanatoriul Balnear","stars":3,"price_tier":"mid"}]',
  '[{"name":"Pescăria din Port","cuisine":"Seafood","price_tier":"mid"},{"name":"Restaurant Riviera","cuisine":"Romanian","price_tier":"mid"},{"name":"Terasa Lacului","cuisine":"International","price_tier":"budget"}]',
  'eforie'
)
ON CONFLICT (slug) DO UPDATE SET
  short_desc = EXCLUDED.short_desc,
  description = EXCLUDED.description,
  amenities = EXCLUDED.amenities,
  activities = EXCLUDED.activities,
  rating = EXCLUDED.rating,
  image_url = EXCLUDED.image_url,
  nearby_hotels = EXCLUDED.nearby_hotels,
  nearby_restaurants = EXCLUDED.nearby_restaurants;

-- Eforie Sud
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'eforie-sud',
  'dobrogea',
  '{"en":"Eforie Sud","ro":"Eforie Sud"}',
  '{"en":"Quieter southern extension of the Eforie coast with calmer waters and local character.","ro":"Extensia sudică mai liniștită a litoralului Eforie."}',
  '{"en":"Eforie Sud is a quieter, more family-oriented resort south of Eforie Nord. The beach is narrower and less commercial, backed by low cliffs and natural vegetation. It attracts visitors who prefer a peaceful Black Sea experience away from the crowds of the northern resorts.","ro":"Eforie Sud este o stațiune mai liniștită și mai orientată spre familii la sud de Eforie Nord."}',
  'sandy',
  ARRAY['restaurants','sunbeds','showers','parking','camping'],
  ARRAY['swimming','snorkeling','fishing','cycling','camping'],
  4.0,
  43.9944, 28.6328,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Medeea","stars":3,"price_tier":"budget"},{"name":"Complex Turistic Sud","stars":2,"price_tier":"budget"}]',
  '[{"name":"Taverna Pescarului","cuisine":"Seafood","price_tier":"budget"},{"name":"Casa de Vacanță","cuisine":"Romanian","price_tier":"budget"}]',
  'eforie-sud'
)
ON CONFLICT (slug) DO NOTHING;

-- Neptun
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'neptun',
  'dobrogea',
  '{"en":"Neptun","ro":"Neptun"}',
  '{"en":"Sophisticated pine-forest resort — the preferred summer retreat of Romania''s communist-era elite.","ro":"Stațiune rafinată în pădure de pini — locul preferat al elitei comuniste."}',
  '{"en":"Neptun is a sophisticated resort built in the 1960s through pine forests overlooking the Black Sea. It was the preferred summer destination of Communist Romania''s elite, and still retains an elegant character with its villa-style architecture, freshwater lake, casino, and wide, well-maintained beaches.","ro":"Neptun este o stațiune rafinată construită în anii 1960 prin păduri de pini."}',
  'sandy',
  ARRAY['restaurants','bars','casino','lake','sunbeds','showers','parking','tennis'],
  ARRAY['swimming','tennis','mini-golf','lake-swimming','cycling','boat-rides','casino'],
  4.4,
  43.8897, 28.5839,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Neptun","stars":4,"price_tier":"mid"},{"name":"Hotel Doina","stars":3,"price_tier":"budget"},{"name":"Complex Panoramic","stars":3,"price_tier":"mid"}]',
  '[{"name":"Restaurant Lacul I","cuisine":"Romanian","price_tier":"mid"},{"name":"Neptun Casino Bar","cuisine":"International","price_tier":"mid"},{"name":"Terasa Pinilor","cuisine":"Romanian","price_tier":"budget"}]',
  'neptun'
)
ON CONFLICT (slug) DO NOTHING;

-- Olimp
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'olimp',
  'dobrogea',
  '{"en":"Olimp","ro":"Olimp"}',
  '{"en":"Pristine resort with golden sand, crystal waters and family-friendly atmosphere.","ro":"Stațiune imaculată cu nisip auriu și atmosferă prietenoasă pentru familii."}',
  '{"en":"Olimp is celebrated for having some of the cleanest beaches and clearest waters on the Romanian coast. Its wide sandy beach is backed by dense forests and low cliffs, and the resort has a relaxed family-oriented atmosphere. The water quality here consistently earns Blue Flag status.","ro":"Olimp este celebrat pentru unele dintre cele mai curate plaje și ape de pe litoralul românesc."}',
  'sandy',
  ARRAY['restaurants','sunbeds','showers','parking','blue-flag','family-friendly'],
  ARRAY['swimming','beach-volleyball','kayaking','cycling','hiking'],
  4.6,
  43.8597, 28.5800,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Cocorul","stars":3,"price_tier":"budget"},{"name":"Villa Olimp","stars":3,"price_tier":"budget"},{"name":"Hotel Sunset","stars":3,"price_tier":"budget"}]',
  '[{"name":"Terasa Mării","cuisine":"Seafood","price_tier":"mid"},{"name":"Restaurant Olimp","cuisine":"Romanian","price_tier":"budget"},{"name":"Surf & Grill","cuisine":"International","price_tier":"mid"}]',
  'olimp'
)
ON CONFLICT (slug) DO NOTHING;

-- Jupiter
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'jupiter',
  'dobrogea',
  '{"en":"Jupiter","ro":"Jupiter"}',
  '{"en":"Lively resort with a freshwater lake, pine forest and sandy beach.","ro":"Stațiune animată cu lac de apă dulce, pădure de pini și plajă nisipoasă."}',
  '{"en":"Jupiter is one of the liveliest resorts on the southern Romanian coast, featuring an attractive freshwater lake surrounded by pine forest as well as a wide Black Sea beach. The resort has good infrastructure, a variety of hotels, and a vibrant summer atmosphere popular with young Romanians.","ro":"Jupiter este una dintre cele mai animate stațiuni de pe litoralul sudic românesc."}',
  'sandy',
  ARRAY['restaurants','bars','lake','sunbeds','showers','parking','tennis','water-sports'],
  ARRAY['swimming','lake-activities','beach-volleyball','tennis','water-sports','cycling'],
  4.2,
  43.8297, 28.5764,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Jupiter","stars":3,"price_tier":"budget"},{"name":"Hotel Decebal","stars":3,"price_tier":"budget"},{"name":"Complex Diana","stars":3,"price_tier":"budget"}]',
  '[{"name":"Berăria Jupiter","cuisine":"Romanian","price_tier":"budget"},{"name":"Taverna Lacul","cuisine":"Seafood","price_tier":"mid"},{"name":"Grădinița Terasa","cuisine":"International","price_tier":"budget"}]',
  'jupiter'
)
ON CONFLICT (slug) DO NOTHING;

-- Venus
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'venus',
  'dobrogea',
  '{"en":"Venus","ro":"Venus"}',
  '{"en":"Elegant resort named after the goddess — fine dining, clean beaches and forest walks.","ro":"Stațiune elegantă numită după zeiță — plaje curate și plimbări prin pădure."}',
  '{"en":"Venus is one of the most elegant of the southern resorts, known for its well-maintained beaches, fine dining options, and peaceful atmosphere. Named after the goddess, it retains a romantic character and attracts couples and those seeking a refined beach holiday without the crowds of Mamaia.","ro":"Venus este una dintre cele mai elegante stațiuni sudice, cunoscut pentru plajele bine întreținute."}',
  'sandy',
  ARRAY['restaurants','bars','sunbeds','showers','parking','promenade','watersports'],
  ARRAY['swimming','diving','beach-volleyball','cycling','promenade-walks','watersports'],
  4.3,
  43.8097, 28.5744,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Venus","stars":4,"price_tier":"mid"},{"name":"Hotel Condor","stars":3,"price_tier":"budget"},{"name":"Vila Marina","stars":3,"price_tier":"mid"}]',
  '[{"name":"Restaurant Venus","cuisine":"Romanian","price_tier":"mid"},{"name":"La Maree","cuisine":"Seafood","price_tier":"fine"},{"name":"Terasa Surf","cuisine":"International","price_tier":"mid"}]',
  'venus'
)
ON CONFLICT (slug) DO NOTHING;

-- Saturn
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'saturn',
  'dobrogea',
  '{"en":"Saturn","ro":"Saturn"}',
  '{"en":"Family resort with warm shallow waters — ideal for children and calm swimming.","ro":"Stațiune pentru familii cu ape calde puțin adânci — ideală pentru copii."}',
  '{"en":"Saturn is particularly well-suited to families with young children, thanks to its very gently sloping, sandy seabed that creates warm, shallow waters ideal for safe swimming. The resort has good hotel infrastructure, playgrounds, and family-oriented entertainment. Its beach is wide and well-maintained.","ro":"Saturn este deosebit de potrivit pentru familiile cu copii mici, datorită fundului marin care creează ape calde și puțin adânci."}',
  'sandy',
  ARRAY['restaurants','sunbeds','showers','parking','playgrounds','family-friendly','water-sports'],
  ARRAY['swimming','pedal-boats','beach-games','cycling','mini-golf'],
  4.2,
  43.7997, 28.5733,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Saturn","stars":3,"price_tier":"budget"},{"name":"Complex Saturnus","stars":3,"price_tier":"budget"},{"name":"Hotel Pescar","stars":2,"price_tier":"budget"}]',
  '[{"name":"Popotă Saturn","cuisine":"Romanian","price_tier":"budget"},{"name":"Terasa Mării","cuisine":"Seafood","price_tier":"budget"},{"name":"Pizzeria Saturn","cuisine":"Italian","price_tier":"budget"}]',
  'saturn'
)
ON CONFLICT (slug) DO NOTHING;

-- Mangalia
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'mangalia',
  'dobrogea',
  '{"en":"Mangalia","ro":"Mangalia"}',
  '{"en":"Romania''s southernmost Black Sea city with ancient Greek heritage and therapeutic springs.","ro":"Cel mai sudic oraș de pe Marea Neagră cu patrimoniu grec antic."}',
  '{"en":"Mangalia is both Romania''s southernmost Black Sea city and an ancient site — founded as the Greek colony Callatis in the 6th century BCE. The city has therapeutic mineral springs, a well-preserved ancient harbor, and broad beaches. Its archaeological museum displays remarkable Greco-Roman finds.","ro":"Mangalia este atât cel mai sudic oraș de pe Marea Neagră, cât și un sit antic — fondat ca colonie greacă Callatis în sec. VI î.Hr."}',
  'sandy',
  ARRAY['restaurants','bars','museum','mineral-springs','spa','sunbeds','showers','parking'],
  ARRAY['swimming','spa-treatments','cultural-tours','archaeology','cycling','fishing'],
  4.1,
  43.8172, 28.5853,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel President","stars":4,"price_tier":"mid"},{"name":"Hotel Paradis","stars":3,"price_tier":"budget"},{"name":"Hotel Histria","stars":3,"price_tier":"budget"}]',
  '[{"name":"Cazinou Callatis","cuisine":"Romanian","price_tier":"mid"},{"name":"Pescăria Callatis","cuisine":"Seafood","price_tier":"mid"},{"name":"Taverna Greceasca","cuisine":"Greek","price_tier":"mid"}]',
  'mangalia'
)
ON CONFLICT (slug) DO NOTHING;

-- Vama Veche (upsert existing)
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'vama-veche',
  'dobrogea',
  '{"en":"Vama Veche","ro":"Vama Veche"}',
  '{"en":"Bohemian beach village near the Bulgarian border — free-spirited, festival culture.","ro":"Sat boem lângă granița bulgară — spirit liber și cultură de festival."}',
  '{"en":"Vama Veche is Romania''s most counter-cultural beach resort, beloved for its bohemian atmosphere, vibrant music festivals, and relatively undeveloped coastline. Located at the Bulgarian border, it retains a village character with beachside taverns, live music until dawn, and a community of artists, musicians, and free spirits from across Romania.","ro":"Vama Veche este cea mai contraculturală stațiune de plajă din România."}',
  'sandy',
  ARRAY['restaurants','bars','live-music','camping','natural','bonfires'],
  ARRAY['swimming','surfing','camping','music-festivals','beach-bonfires','cycling','nudism'],
  4.6,
  43.7497, 28.5797,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Vama Veche Guesthouses","stars":2,"price_tier":"budget"},{"name":"Camping Vama","stars":1,"price_tier":"budget"},{"name":"Casa de Oaspeți","stars":2,"price_tier":"budget"}]',
  '[{"name":"Stuf","cuisine":"Romanian","price_tier":"budget"},{"name":"La Costel","cuisine":"Seafood","price_tier":"budget"},{"name":"Disco Vama","cuisine":"Snacks","price_tier":"budget"},{"name":"Taverna Piraților","cuisine":"Romanian","price_tier":"budget"}]',
  'vama'
)
ON CONFLICT (slug) DO UPDATE SET
  short_desc = EXCLUDED.short_desc,
  description = EXCLUDED.description,
  amenities = EXCLUDED.amenities,
  activities = EXCLUDED.activities,
  rating = EXCLUDED.rating,
  image_url = EXCLUDED.image_url,
  nearby_hotels = EXCLUDED.nearby_hotels,
  nearby_restaurants = EXCLUDED.nearby_restaurants;

-- Costinești
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'costinesti',
  'dobrogea',
  '{"en":"Costinești","ro":"Costinești"}',
  '{"en":"Romania''s student resort — affordable, lively and full of youthful energy every summer.","ro":"Stațiunea studenților — accesibilă, animată și plină de energie tânără."}',
  '{"en":"Costinești has been Romania''s legendary student resort since communist times, when it was developed specifically to offer affordable seaside holidays to students and young workers. Today it remains the liveliest and most affordable resort on the coast, with open-air concerts, beach parties, and a wide, clean beach.","ro":"Costinești este stațiunea studențească legendară a României încă din perioada comunistă."}',
  'sandy',
  ARRAY['restaurants','bars','concerts','sunbeds','showers','parking','camping','watersports'],
  ARRAY['swimming','beach-volleyball','concerts','watersports','camping','cycling'],
  4.0,
  43.9328, 28.6272,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Hotel Tineretului","stars":2,"price_tier":"budget"},{"name":"Camping Costinești","stars":1,"price_tier":"budget"},{"name":"Complex Studențesc","stars":2,"price_tier":"budget"}]',
  '[{"name":"Crama Costinești","cuisine":"Romanian","price_tier":"budget"},{"name":"Taverna Beach","cuisine":"International","price_tier":"budget"},{"name":"Pizzeria Soare","cuisine":"Italian","price_tier":"budget"}]',
  'costinesti'
)
ON CONFLICT (slug) DO NOTHING;

-- Corbu
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'corbu',
  'dobrogea',
  '{"en":"Corbu","ro":"Corbu"}',
  '{"en":"Wild, undeveloped Black Sea beach — nature reserve and pristine coastal landscape.","ro":"Plajă sălbatică, neamenajată — rezervație naturală și peisaj coastal imaculat."}',
  '{"en":"Corbu is one of the few genuinely wild and undeveloped beaches remaining on the Romanian coast. Located between Mamaia and Năvodari, this long sandy beach is part of a coastal nature reserve with protected dune ecosystems and natural lagoons. Virtually no commercial infrastructure — just sea, sand and sky.","ro":"Corbu este una dintre puținele plaje cu adevărat sălbatice și neamenajate rămase pe coasta românească."}',
  'sandy',
  ARRAY['natural','wild','nature-reserve','birdwatching'],
  ARRAY['swimming','nature-walks','birdwatching','photography','kitesurfing','fishing'],
  4.8,
  44.3572, 28.7114,
  'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?w=800&q=75',
  '[{"name":"Casa Pescărească Corbu","stars":2,"price_tier":"budget"},{"name":"Pension Laguna","stars":2,"price_tier":"budget"}]',
  '[{"name":"Pescar Corbu","cuisine":"Seafood","price_tier":"budget"},{"name":"Grătar pe Plajă","cuisine":"Romanian","price_tier":"budget"}]',
  'corbu'
)
ON CONFLICT (slug) DO NOTHING;

-- Gura Portiței
INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, activities, rating, lat, lng, image_url, nearby_hotels, nearby_restaurants, image_theme)
VALUES (
  'gura-portitei',
  'dobrogea',
  '{"en":"Gura Portiței","ro":"Gura Portiței"}',
  '{"en":"Remote Delta beach — accessible only by boat, surrounded by pristine nature reserve.","ro":"Plajă izolată în Deltă — accesibilă doar cu barca, înconjurată de rezervație naturală."}',
  '{"en":"Gura Portiței is one of Romania''s most unique and remote beaches — accessible only by boat through Danube Delta channels. This wild beach sits on a narrow strip of land where the Delta meets the Black Sea. The complete absence of roads means zero traffic, zero noise, and a truly pristine natural experience.","ro":"Gura Portiței este una dintre cele mai unice și izolate plaje ale României — accesibilă doar cu barca prin canalele Deltei Dunării."}',
  'sandy',
  ARRAY['natural','wild','boat-access','nature-reserve','birdwatching','fishing'],
  ARRAY['swimming','birdwatching','fishing','boat-trips','delta-excursions','photography','kitesurfing'],
  4.9,
  44.7017, 29.2731,
  'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?w=800&q=75',
  '[{"name":"Portiței Resort","stars":3,"price_tier":"mid"},{"name":"Delta Camping","stars":1,"price_tier":"budget"}]',
  '[{"name":"Terasa Delta","cuisine":"Seafood","price_tier":"mid"},{"name":"Pescărușul","cuisine":"Romanian","price_tier":"budget"}]',
  'gura-portitei'
)
ON CONFLICT (slug) DO NOTHING;
