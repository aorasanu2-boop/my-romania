/*
# Romania Tourism Platform — New Feature Tables

Adds hiking_routes, bike_routes, ski_resorts, beaches, unesco_sites,
and itineraries. Uses existing favorites and reviews tables (target_type/target_id schema).
*/

-- ============================================================
-- ITINERARIES
-- ============================================================
CREATE TABLE IF NOT EXISTS itineraries (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title       text NOT NULL,
  days        smallint NOT NULL DEFAULT 3,
  regions     text[] DEFAULT '{}',
  interests   text[] DEFAULT '{}',
  content     jsonb NOT NULL DEFAULT '[]',
  is_public   boolean NOT NULL DEFAULT false,
  created_at  timestamptz DEFAULT now()
);

ALTER TABLE itineraries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_or_public_itineraries" ON itineraries;
CREATE POLICY "select_own_or_public_itineraries" ON itineraries FOR SELECT
  TO anon, authenticated USING (is_public = true OR auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_itinerary" ON itineraries;
CREATE POLICY "insert_own_itinerary" ON itineraries FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_itinerary" ON itineraries;
CREATE POLICY "update_own_itinerary" ON itineraries FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_itinerary" ON itineraries;
CREATE POLICY "delete_own_itinerary" ON itineraries FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- HIKING ROUTES
-- ============================================================
CREATE TABLE IF NOT EXISTS hiking_routes (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         text UNIQUE NOT NULL,
  region       text NOT NULL,
  name         jsonb NOT NULL DEFAULT '{}',
  short_desc   jsonb NOT NULL DEFAULT '{}',
  description  jsonb NOT NULL DEFAULT '{}',
  difficulty   text NOT NULL DEFAULT 'moderate',
  distance_km  numeric(6,1),
  elevation_m  integer,
  duration_h   numeric(4,1),
  start_lat    numeric(9,6),
  start_lng    numeric(9,6),
  waypoints    jsonb DEFAULT '[]',
  image_theme  text DEFAULT 'mountains',
  approved     boolean NOT NULL DEFAULT true,
  created_at   timestamptz DEFAULT now()
);

ALTER TABLE hiking_routes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_hiking" ON hiking_routes;
CREATE POLICY "public_read_hiking" ON hiking_routes FOR SELECT
  TO anon, authenticated USING (approved = true);

-- ============================================================
-- BIKE ROUTES
-- ============================================================
CREATE TABLE IF NOT EXISTS bike_routes (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         text UNIQUE NOT NULL,
  region       text NOT NULL,
  name         jsonb NOT NULL DEFAULT '{}',
  short_desc   jsonb NOT NULL DEFAULT '{}',
  description  jsonb NOT NULL DEFAULT '{}',
  difficulty   text NOT NULL DEFAULT 'moderate',
  distance_km  numeric(6,1),
  elevation_m  integer,
  duration_h   numeric(4,1),
  route_type   text DEFAULT 'loop',
  start_lat    numeric(9,6),
  start_lng    numeric(9,6),
  image_theme  text DEFAULT 'cycling',
  approved     boolean NOT NULL DEFAULT true,
  created_at   timestamptz DEFAULT now()
);

ALTER TABLE bike_routes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_bike" ON bike_routes;
CREATE POLICY "public_read_bike" ON bike_routes FOR SELECT
  TO anon, authenticated USING (approved = true);

-- ============================================================
-- SKI RESORTS
-- ============================================================
CREATE TABLE IF NOT EXISTS ski_resorts (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            text UNIQUE NOT NULL,
  region          text NOT NULL,
  name            jsonb NOT NULL DEFAULT '{}',
  short_desc      jsonb NOT NULL DEFAULT '{}',
  description     jsonb NOT NULL DEFAULT '{}',
  altitude_min_m  integer,
  altitude_max_m  integer,
  runs_total      integer,
  lifts_total     integer,
  season_start    text,
  season_end      text,
  lat             numeric(9,6),
  lng             numeric(9,6),
  website         text,
  image_theme     text DEFAULT 'ski',
  approved        boolean NOT NULL DEFAULT true,
  created_at      timestamptz DEFAULT now()
);

ALTER TABLE ski_resorts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_ski" ON ski_resorts;
CREATE POLICY "public_read_ski" ON ski_resorts FOR SELECT
  TO anon, authenticated USING (approved = true);

-- ============================================================
-- BEACHES
-- ============================================================
CREATE TABLE IF NOT EXISTS beaches (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         text UNIQUE NOT NULL,
  region       text NOT NULL DEFAULT 'dobrogea',
  name         jsonb NOT NULL DEFAULT '{}',
  short_desc   jsonb NOT NULL DEFAULT '{}',
  description  jsonb NOT NULL DEFAULT '{}',
  beach_type   text DEFAULT 'sandy',
  amenities    text[] DEFAULT '{}',
  lat          numeric(9,6),
  lng          numeric(9,6),
  image_theme  text DEFAULT 'beach',
  approved     boolean NOT NULL DEFAULT true,
  created_at   timestamptz DEFAULT now()
);

ALTER TABLE beaches ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_beaches" ON beaches;
CREATE POLICY "public_read_beaches" ON beaches FOR SELECT
  TO anon, authenticated USING (approved = true);

-- ============================================================
-- UNESCO SITES
-- ============================================================
CREATE TABLE IF NOT EXISTS unesco_sites (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            text UNIQUE NOT NULL,
  region          text NOT NULL,
  name            jsonb NOT NULL DEFAULT '{}',
  short_desc      jsonb NOT NULL DEFAULT '{}',
  description     jsonb NOT NULL DEFAULT '{}',
  year_inscribed  integer,
  criteria        text,
  lat             numeric(9,6),
  lng             numeric(9,6),
  image_theme     text DEFAULT 'heritage',
  approved        boolean NOT NULL DEFAULT true,
  created_at      timestamptz DEFAULT now()
);

ALTER TABLE unesco_sites ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_unesco" ON unesco_sites;
CREATE POLICY "public_read_unesco" ON unesco_sites FOR SELECT
  TO anon, authenticated USING (approved = true);

-- ============================================================
-- SEED DATA
-- ============================================================

INSERT INTO hiking_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, start_lat, start_lng, image_theme) VALUES
('creasta-fagaras', 'transylvania', '{"en":"Fagaras Ridge Trail","ro":"Creasta Făgărașului"}', '{"en":"Romania''s most spectacular alpine ridge walk.","ro":"Cel mai spectaculos traseu alpin din România."}', '{"en":"The Fagaras Ridge is the crown jewel of Romanian hiking. At over 2,500m for most of its length, this multi-day traverse offers breathtaking views over both Transylvania and Muntenia. The trail passes near Moldoveanu Peak at 2,544m — the highest point in Romania.","ro":"Creasta Făgărașului este bijuteria coroanei drumeției românești."}', 'hard', 72.0, 2544, 36.0, 45.5936, 24.7384, 'fagaras')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO hiking_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, start_lat, start_lng, image_theme) VALUES
('apuseni-cetatile-ponorului', 'crisana', '{"en":"Cetățile Ponorului Circuit","ro":"Cetățile Ponorului"}', '{"en":"Spectacular karst landscape with caves and sinkholes in Apuseni.","ro":"Peisaj karstic spectaculos cu peșteri și doline în Apuseni."}', '{"en":"One of the most dramatic karst landscapes in Europe, this circuit takes hikers through a sequence of karst depressions, the largest natural amphitheater in Romania, and impressive cave entrances carved by the Ponor stream.","ro":"Unul dintre cele mai dramatice peisaje carstice din Europa."}', 'moderate', 14.0, 1200, 6.0, 46.5489, 22.7901, 'karst')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO hiking_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, start_lat, start_lng, image_theme) VALUES
('bucegi-platoul', 'muntenia', '{"en":"Bucegi Plateau Loop","ro":"Circuitul Platoului Bucegi"}', '{"en":"Iconic plateau hike past the Sphinx and Babele rock formations.","ro":"Traseu iconic pe platou pe lângă Sfinx și Babele."}', '{"en":"The Bucegi Plateau is famous for the Sphinx and Babele rock formations that dot a high alpine plateau at 2,200m with sweeping views of Prahova Valley. A gondola from Busteni provides easy access for day hikers.","ro":"Platoul Bucegi este una dintre cele mai vizitate destinații montane."}', 'moderate', 18.0, 2505, 7.0, 45.4167, 25.4833, 'bucegi')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO hiking_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, start_lat, start_lng, image_theme) VALUES
('retezat-gemenele', 'oltenia', '{"en":"Retezat Glacial Lakes Trail","ro":"Lacurile Glaciare din Retezat"}', '{"en":"Pristine glacial lakes in Retezat National Park.","ro":"Lacuri glaciare în Parcul Național Retezat."}', '{"en":"Retezat National Park, Romania''s oldest national park, harbors over 80 glacial lakes. The Gemenele circuit showcases stunning biodiversity — chamois, bears, and over 300 plant species in one of Europe''s wildest remaining landscapes.","ro":"Parcul Național Retezat, cel mai vechi parc național al României."}', 'moderate', 22.0, 2509, 9.0, 45.3667, 22.9000, 'retezat')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO hiking_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, start_lat, start_lng, image_theme) VALUES
('ceahlau-toaca', 'moldova', '{"en":"Ceahlău — Toaca Peak","ro":"Ceahlău — Vârful Toaca"}', '{"en":"Sacred mountain of Moldova with mystical formations and panoramic views.","ro":"Muntele sacru al Moldovei cu formațiuni stâncoase și panorame."}', '{"en":"Ceahlău is revered as the sacred mountain of Moldova, featuring dramatic rock formations and flora zones from oak to alpine. The ascent to Toaca Peak offers panoramic views over Lake Bicaz and the entire Eastern Carpathians.","ro":"Ceahlăul este venerat ca muntele sacru al moldovenilor."}', 'moderate', 16.0, 1904, 7.0, 46.9667, 25.9500, 'ceahlau')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO bike_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, route_type, start_lat, start_lng, image_theme) VALUES
('via-transilvanica-bike', 'transylvania', '{"en":"Via Transilvanica Cycling","ro":"Via Transilvanica — Bicicletă"}', '{"en":"800km epic cycling journey through the heart of Transylvania.","ro":"Cicloturism epic de 800km prin inima Transilvaniei."}', '{"en":"Via Transilvanica is Romania''s answer to the Camino de Santiago — an 800km marked route linking Putna Monastery to Drobeta-Turnu Severin. The cycling variant follows scenic country roads through medieval villages, vineyards, and ancient fortresses.","ro":"Via Transilvanica este răspunsul României la Camino de Santiago."}', 'hard', 800.0, 8000, 80.0, 'one-way', 47.8700, 25.5800, 'trail')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO bike_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, route_type, start_lat, start_lng, image_theme) VALUES
('saxon-villages-circuit', 'transylvania', '{"en":"Saxon Villages Circuit","ro":"Circuitul Satelor Săsești"}', '{"en":"Peaceful cycling through medieval Saxon villages with fortified churches.","ro":"Cicloturism pașnic prin sate săsești medievale."}', '{"en":"This gentle cycling circuit connects the most beautiful Saxon villages — Viscri, Biertan, Alma Vii, and Saschiz — each protected by UNESCO-listed fortified churches. The route follows quiet lanes through rolling farmland unchanged since the Middle Ages.","ro":"Acest circuit cicloturistic leagă cele mai frumoase sate săsești."}', 'easy', 80.0, 800, 8.0, 'loop', 46.0956, 25.0478, 'saxon')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO bike_routes (slug, region, name, short_desc, description, difficulty, distance_km, elevation_m, duration_h, route_type, start_lat, start_lng, image_theme) VALUES
('danube-delta-cycling', 'dobrogea', '{"en":"Danube Delta Cycling","ro":"Cicloturism în Delta Dunării"}', '{"en":"Flat cycling through wetlands, canals and bird paradise in the Delta.","ro":"Cicloturism plat prin Delta Dunării."}', '{"en":"The Danube Delta offers a unique flat cycling experience through Europe''s largest and best-preserved delta. Routes wind alongside canals where pelicans, herons and egrets nest, through reed beds and past traditional fishing villages.","ro":"Delta Dunării oferă o experiență unică de cicloturism plat."}', 'easy', 45.0, 0, 4.0, 'loop', 45.1667, 29.6333, 'delta')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO ski_resorts (slug, region, name, short_desc, description, altitude_min_m, altitude_max_m, runs_total, lifts_total, season_start, season_end, lat, lng, image_theme) VALUES
('poiana-brasov', 'transylvania', '{"en":"Poiana Brasov","ro":"Poiana Brașov"}', '{"en":"Romania''s most famous ski resort at the foot of Postavarul Massif.","ro":"Cea mai faimoasă stațiune de schi din România."}', '{"en":"Poiana Brasov is Romania''s premier ski destination at 1,030–1,799m altitude. The resort offers 20km of ski slopes for all levels, 10 ski lifts including 2 cable cars, and a lively après-ski scene in spectacular Carpathian forest.","ro":"Poiana Brașov este destinația de schi de top a României."}', 1030, 1799, 14, 10, 'December', 'March', 45.5956, 25.5436, 'poiana')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO ski_resorts (slug, region, name, short_desc, description, altitude_min_m, altitude_max_m, runs_total, lifts_total, season_start, season_end, lat, lng, image_theme) VALUES
('sinaia', 'muntenia', '{"en":"Sinaia","ro":"Sinaia"}', '{"en":"The Pearl of the Carpathians — royal resort with belle-époque architecture.","ro":"Perla Carpaților — stațiune regală cu arhitectură belle-époque."}', '{"en":"Sinaia earned the nickname Pearl of the Carpathians as Romania''s first mountain resort. Today it offers 15 ski slopes at 800–2,000m, a gondola, and the magnificent Peles Castle for a royal experience between runs.","ro":"Sinaia și-a câștigat porecla Perla Carpaților ca prima stațiune montană."}', 800, 2000, 15, 8, 'December', 'March', 45.3553, 25.5497, 'sinaia')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO ski_resorts (slug, region, name, short_desc, description, altitude_min_m, altitude_max_m, runs_total, lifts_total, season_start, season_end, lat, lng, image_theme) VALUES
('predeal', 'transylvania', '{"en":"Predeal","ro":"Predeal"}', '{"en":"Romania''s highest town — a charming ski resort at 1,040m.","ro":"Cel mai înalt oraș din România — stațiune de schi la 1.040m."}', '{"en":"Predeal is Romania''s highest town at 1,040m, making it a reliable snow-guaranteed ski destination. The 5 ski slopes are ideal for families and beginners, while the proximity to Brasov makes it a perfect base for the Prahova Valley ski corridor.","ro":"Predeal este cel mai înalt oraș din România la 1.040m."}', 1040, 1455, 5, 4, 'December', 'March', 45.5069, 25.5763, 'predeal')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO ski_resorts (slug, region, name, short_desc, description, altitude_min_m, altitude_max_m, runs_total, lifts_total, season_start, season_end, lat, lng, image_theme) VALUES
('ranca', 'oltenia', '{"en":"Rânca","ro":"Rânca"}', '{"en":"High-altitude ski resort in the Southern Carpathians, gateway to Parâng.","ro":"Stațiune de schi la mare altitudine în Carpații Meridionali."}', '{"en":"Rânca sits at 1,600m on the slopes of the Parâng Mountains — one of Romania''s highest and most snow-reliable resorts. The resort offers 6 slopes accessed by 4 lifts, surrounded by old-growth conifer forest. A less crowded alternative to Prahova Valley.","ro":"Rânca se află la 1.600m pe versanții Munților Parâng."}', 1600, 1879, 6, 4, 'December', 'April', 45.3256, 23.6089, 'ranca')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, lat, lng, image_theme) VALUES
('mamaia', 'dobrogea', '{"en":"Mamaia","ro":"Mamaia"}', '{"en":"Romania''s Riviera — the most glamorous Black Sea resort.","ro":"Riviera României — cea mai glamouroasă stațiune de pe Marea Neagră."}', '{"en":"Mamaia is Romania''s most famous Black Sea resort, stretching 8km along a narrow sand barrier between the sea and Lake Siutghiol. Known as the Romanian Riviera, it offers wide sandy beaches, vibrant nightlife, top restaurants, and a gondola cable car over the lake.","ro":"Mamaia este cea mai faimoasă stațiune de pe litoralul românesc."}', 'sandy', ARRAY['restaurants','bars','water-sports','sunbeds','showers','parking','nightlife'], 44.2550, 28.6380, 'mamaia')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, lat, lng, image_theme) VALUES
('vama-veche', 'dobrogea', '{"en":"Vama Veche","ro":"Vama Veche"}', '{"en":"Bohemian beach village near the Bulgarian border — free-spirited coast.","ro":"Sat boem pe plajă lângă granița bulgară."}', '{"en":"Vama Veche is Romania''s most counter-cultural beach resort, beloved for its bohemian atmosphere, vibrant music festivals, and undeveloped coastline. Located near the Bulgarian border, it retains a village character with beachside taverns and live music.","ro":"Vama Veche este cea mai contraculturală stațiune de plajă din România."}', 'sandy', ARRAY['restaurants','bars','live-music','camping','natural'], 43.7497, 28.5797, 'vama')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, lat, lng, image_theme) VALUES
('eforie-nord', 'dobrogea', '{"en":"Eforie Nord","ro":"Eforie Nord"}', '{"en":"Healing mud and mineral lakes meet the Black Sea — wellness coast.","ro":"Nămol terapeutic și lacuri minerale pe Marea Neagră."}', '{"en":"Eforie Nord combines Black Sea beaches with therapeutic mud from Lake Techirghiol. The sulfurous black mud has been used for spa treatments since ancient times, attracting visitors seeking natural healing alongside traditional beach tourism.","ro":"Eforie Nord este renumit pentru combinarea plajelor cu nămolul terapeutic."}', 'sandy', ARRAY['spa','mud-therapy','restaurants','medical','sunbeds','showers'], 44.0597, 28.6370, 'eforie')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO beaches (slug, region, name, short_desc, description, beach_type, amenities, lat, lng, image_theme) VALUES
('2-mai', 'dobrogea', '{"en":"2 Mai","ro":"2 Mai"}', '{"en":"Unspoiled wild beach village — nature and authenticity on the Romanian coast.","ro":"Sat de plajă neamenajat — natură și autenticitate."}', '{"en":"2 Mai is an unspoiled seaside village just north of Vama Veche, beloved for its wild beach, clear water, and absence of commercial development. The beach is backed by natural sand dunes and a small lagoon creating a unique ecosystem.","ro":"2 Mai este un sat neamenajat de lângă Vama Veche."}', 'sandy', ARRAY['natural','wild'], 43.7756, 28.5722, 'doi-mai')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO unesco_sites (slug, region, name, short_desc, description, year_inscribed, criteria, lat, lng, image_theme) VALUES
('danube-delta-unesco', 'dobrogea', '{"en":"Danube Delta","ro":"Delta Dunării"}', '{"en":"Europe''s largest and best-preserved river delta — UNESCO World Heritage biosphere.","ro":"Cel mai mare delta din Europa — patrimoniu UNESCO."}', '{"en":"The Danube Delta was inscribed as a UNESCO World Heritage Site in 1991. Europe''s second-longest river creates 5,800 km² of wetlands, home to 300+ bird species including the world''s largest pelican colony.","ro":"Delta Dunării a fost înscrisă ca Sit UNESCO în 1991."}', 1991, 'Natural (vii, x)', 45.2000, 29.2000, 'delta')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO unesco_sites (slug, region, name, short_desc, description, year_inscribed, criteria, lat, lng, image_theme) VALUES
('painted-churches-bucovina', 'moldova', '{"en":"Painted Churches of Bucovina","ro":"Bisericile Pictate din Bucovina"}', '{"en":"Medieval Orthodox churches with extraordinary external frescoes.","ro":"Biserici ortodoxe medievale cu fresce exterioare extraordinare."}', '{"en":"Built between 1487 and 1547, the painted churches of Moldavia have exterior walls entirely covered with vivid frescoes depicting Biblical scenes and the Siege of Constantinople — a pictorial Bible for a medieval population.","ro":"Construite între 1487 și 1547, bisericile pictate ale Moldovei au pereții exteriori acoperiți cu fresce vii."}', 1993, 'Cultural (i, ii, iii, iv)', 47.7261, 25.9269, 'bucovina')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO unesco_sites (slug, region, name, short_desc, description, year_inscribed, criteria, lat, lng, image_theme) VALUES
('wooden-churches-maramures', 'maramures', '{"en":"Wooden Churches of Maramureș","ro":"Bisericile de Lemn din Maramureș"}', '{"en":"Slender timber-spired churches — a unique Gothic folk tradition.","ro":"Biserici cu turle zvelte din lemn — o tradiție gotică unică."}', '{"en":"The eight wooden churches represent a unique synthesis of local building techniques with Gothic structural traditions. Their dramatically tall spires — the tallest wooden spires in the world — and richly decorated interiors are testament to extraordinary Maramureș craftsmanship.","ro":"Cele opt biserici de lemn reprezintă o sinteză unică de tehnici de construcție."}', 2000, 'Cultural (ii, iii, iv)', 47.8500, 23.9000, 'maramures')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO unesco_sites (slug, region, name, short_desc, description, year_inscribed, criteria, lat, lng, image_theme) VALUES
('dacian-fortresses', 'transylvania', '{"en":"Dacian Fortresses of the Orăștie Mountains","ro":"Cetățile Dacice din Munții Orăștiei"}', '{"en":"Remarkable Dacian military architecture from the 1st century BCE.","ro":"Arhitectură militară dacică remarcabilă din sec. I î.Hr."}', '{"en":"The six Dacian fortresses inscribed in 1999 represent the architectural masterpieces of the Geto-Dacian culture. Centered on the royal capital Sarmizegetusa Regia at 1,200m, these stone fortresses used the unique murus dacicus technique.","ro":"Cele șase cetăți dacice reprezintă capodoperele arhitecturale ale culturii geto-dacice."}', 1999, 'Cultural (ii, iii, iv)', 45.6167, 23.3167, 'dacian')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO unesco_sites (slug, region, name, short_desc, description, year_inscribed, criteria, lat, lng, image_theme) VALUES
('saxon-villages-fortified-churches', 'transylvania', '{"en":"Villages with Fortified Churches of Transylvania","ro":"Sate cu Biserici Fortificate din Transilvania"}', '{"en":"Seven Saxon villages with outstanding fortified churches — living medieval heritage.","ro":"Șapte sate săsești cu biserici fortificate remarcabile."}', '{"en":"Seven villages with their remarkably preserved fortified churches were inscribed as outstanding examples of a cultural landscape shaped by the Transylvanian Saxons over 800 years. Biertan, Viscri, Prejmer, Saschiz, Valea Viilor, Câlnic and Dârjiu preserve a way of life that has disappeared from the rest of Europe.","ro":"Șapte sate cu bisericile lor fortificate remarcabil de bine conservate."}', 1993, 'Cultural (iv)', 46.0956, 24.5478, 'biertan')
ON CONFLICT (slug) DO NOTHING;
