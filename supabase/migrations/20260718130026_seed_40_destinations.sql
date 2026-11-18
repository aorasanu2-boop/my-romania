/*
# Seed 40 Romanian destinations

10 castles · 10 ski resorts · 10 beaches · 10 UNESCO sites
All approved for public display.
*/

INSERT INTO destinations (slug, name, category, county, region, description, image_url, latitude, longitude, rating, opening_hours, website_url) VALUES

-- ── 10 CASTLES ──────────────────────────────────────────────────────────────
('peles-castle','Peleș Castle','castle','Prahova','transylvania',
 'A Neo-Renaissance masterpiece built 1873–1914 as the royal summer residence. Its 160 rooms are richly decorated with European art, carved wood, stained glass and weapons collections. One of the most beautiful castles in the world.',
 '/images/peles-castle.jpg', 45.3600, 25.5453, 4.9,
 'Tue–Sun 09:15–17:00 (Nov–Mar until 15:00)', 'https://peles.ro'),

('bran-castle','Bran Castle','castle','Brașov','transylvania',
 'The legendary Dracula Castle perched on a rocky bluff. Built in 1388 by Teutonic Knights, it served as a custom post and later a royal residence. Now a museum with authentic medieval artifacts and furniture.',
 '/images/bran-castle.jpg', 45.5151, 25.3672, 4.7,
 'Mon 12:00–18:00, Tue–Sun 09:00–18:00', 'https://bran-castle.com'),

('corvin-castle','Corvin Castle','castle','Hunedoara','transylvania',
 'One of the largest Gothic-Renaissance castles in Europe. Built by John Hunyadi in the 15th century, it features soaring towers, a drawbridge over a dry moat, and the legendary 30-metre-deep Prisoner''s Well.',
 '/images/corvin-castle.jpg', 45.7497, 22.8897, 4.8,
 'Tue–Sun 09:00–18:00 (Oct–Mar until 16:00)', 'https://castelulcorvinilor.ro'),

('sighisoara-citadel','Sighișoara Medieval Citadel','castle','Mureș','transylvania',
 'The birthplace of Vlad the Impaler and one of Europe''s last inhabited medieval citadels. The UNESCO-listed historic centre features the 14th-century Clock Tower, School on the Hill, and cobblestone streets lined with colourful guild houses.',
 '/images/sighisoara.jpg', 46.2197, 24.7946, 4.8,
 'Clock Tower: daily 09:00–18:30', 'https://sighisoara.org.ro'),

('fagaras-fortress','Făgăraș Fortress','castle','Brașov','transylvania',
 'One of the best-preserved medieval fortresses in southeastern Europe, surrounded by a wide water moat. Built in the 14th century, it served as residence for Transylvanian princes. Now a regional history museum.',
 null, 45.8412, 24.9731, 4.5,
 'Tue–Sun 10:00–18:00', null),

('rasnov-citadel','Râșnov Citadel','castle','Brașov','transylvania',
 'A picturesque peasant fortress on a rocky hill with sweeping views of the Bârsa Depression. Built by Teutonic Knights in the 13th century as a refuge during Ottoman invasions. Offers stunning panoramas of the surrounding mountains.',
 null, 45.5833, 25.4592, 4.6,
 'Daily 09:00–19:00 (summer), 09:00–16:00 (winter)', null),

('rupea-citadel','Rupea Citadel','castle','Brașov','transylvania',
 'One of Romania''s oldest archaeological sites, dating back to Bronze Age Dacian settlements. Dramatically restored in 2013, the citadel sits on a basalt outcrop and offers panoramic views across Transylvania and the Saxon villages below.',
 null, 46.0342, 25.2201, 4.4,
 'Daily 09:00–20:00 (summer), 09:00–17:00 (winter)', null),

('neamt-fortress','Neamț Fortress','castle','Neamț','moldova',
 'A 14th-century Moldavian stronghold built by Peter I and reinforced by Stephen the Great. Perched on a high rock above the Neamț valley, it commanded the eastern approaches to Moldavia and withstood multiple Ottoman sieges.',
 null, 47.2001, 26.3717, 4.5,
 'Daily 09:00–17:00 (Apr–Oct)', null),

('suceava-fortress','Suceava Fortress','castle','Suceava','moldova',
 'The Seat Fortress of Suceava was the capital of the Principality of Moldavia from the 14th to 17th centuries. Strengthened by Stephen the Great, it became a symbol of Moldavian independence and resilience.',
 null, 47.6461, 26.2550, 4.4,
 'Daily 10:00–18:00', null),

('targoviste-court','Târgoviște Royal Court','castle','Dâmbovița','muntenia',
 'The medieval capital of Wallachia and seat of power for Vlad the Impaler. The iconic Chindia Tower still dominates the ruins of the royal palace. The complex includes the Princely Church and a rich historical museum.',
 null, 44.9325, 25.4568, 4.3,
 'Tue–Sun 09:00–17:00', null),

-- ── 10 SKI RESORTS ──────────────────────────────────────────────────────────
('poiana-brasov','Poiana Brașov','ski-resort','Brașov','transylvania',
 'Romania''s premier ski resort, situated at 1,020–1,800m on the slopes of Mount Postăvaru. Offers 12 ski runs (totalling 20km), 10 cable cars and lifts, and stunning views of Brașov. Excellent après-ski, spa facilities and mountain restaurants.',
 '/images/predeal-ski.jpg', 45.5939, 25.5526, 4.8,
 'Ski season Dec–Mar, daily 09:00–17:00', 'https://poiana-brasov.com'),

('sinaia-ski','Sinaia Ski Resort','ski-resort','Prahova','transylvania',
 'The Pearl of the Carpathians, at 800–2,000m elevation with 14 ski runs totalling 27km. The resort spans Cota 1400 and Cota 2000 zones. Famous for its royal heritage — Peleș Castle is at the foot of the mountain.',
 null, 45.3612, 25.5544, 4.7,
 'Ski season Dec–Mar, daily 08:30–17:00', 'https://sinaia.ro'),

('predeal-ski','Predeal Ski Resort','ski-resort','Brașov','transylvania',
 'Romania''s highest town at 1,033m, with modern ski facilities across 14km of slopes. Ideal for families and beginner skiers. Easy rail access from Bucharest (2.5 hours) makes it a popular weekend destination.',
 '/images/predeal-ski.jpg', 45.5082, 25.5758, 4.5,
 'Ski season Dec–Mar, daily 09:00–17:00', 'https://predeal.ro'),

('azuga-ski','Azuga Ski Resort','ski-resort','Prahova','transylvania',
 'A compact mountain resort at 950–1,600m with 8km of ski runs including the challenging Sorica slope. Known for its authentic mountain atmosphere and proximity to the Bucegi Natural Park. Famous for the Azuga Brewery.',
 null, 45.4385, 25.5563, 4.3,
 'Ski season Dec–Mar, daily 09:00–17:00', null),

('busteni-ski','Bușteni – Caraiman','ski-resort','Prahova','transylvania',
 'A ski resort with cable car access to Bucegi Plateau at 2,206m. The legendary Caraiman Cross (8m tall, illuminated at night) stands nearby. Excellent starting point for winter hiking in Bucegi Natural Park.',
 '/images/bucegi-mountains.jpg', 45.4014, 25.5395, 4.4,
 'Cable car: daily 08:00–17:00 (weather permitting)', null),

('straja-ski','Straja Ski Resort','ski-resort','Hunedoara','transylvania',
 'A charming resort at 1,100–1,868m with 22km of ski slopes, one of Romania''s longest. Known for excellent snow conditions, modern snowmaking, and a lively village atmosphere. Good value alternative to the more crowded resorts.',
 null, 45.3047, 23.1539, 4.4,
 'Ski season Dec–Mar, daily 09:00–17:00', 'https://straja.ro'),

('cavnic-ski','Cavnic Ski Resort','ski-resort','Maramureș','maramures',
 'A well-kept secret in the Gutâi Mountains, with 11km of runs at 950–1,450m elevation. Surrounded by pristine Maramureș forests and traditional wooden villages. Uncrowded slopes and authentic local experience.',
 null, 47.6667, 23.8667, 4.2,
 'Ski season Dec–Mar, daily 09:00–17:00', null),

('vatra-dornei-ski','Vatra Dornei','ski-resort','Suceava','moldova',
 'A spa and ski resort in the Eastern Carpathians at 800–1,200m. Known for its mineral springs, wellness centres and 12km of ski runs. The surrounding Bistrița valley is a paradise for cross-country skiing and snowshoeing.',
 null, 47.3480, 25.3607, 4.3,
 'Ski season Dec–Mar, daily 09:00–16:30', 'https://vatradornei.ro'),

('harghita-bai','Harghita Băi','ski-resort','Harghita','transylvania',
 'A traditional Szekler mountain resort at 1,350m, with ski slopes up to 1,800m and abundant mineral springs. Popular with families for its quiet atmosphere, thermal baths and pristine Harghita Mountains scenery.',
 null, 46.3989, 25.5708, 4.2,
 'Ski season Dec–Mar', null),

('durau-ski','Durău – Ceahlău','ski-resort','Neamț','moldova',
 'A small resort at the foot of majestic Mount Ceahlău, Moldavia''s sacred mountain. Offers 4km of beginner-to-intermediate ski runs. The mountain monastery and spectacular Ceahlău National Park make this a unique dual ski-and-pilgrimage destination.',
 null, 46.9608, 26.0297, 4.1,
 'Ski season Jan–Mar', null),

-- ── 10 BEACHES ──────────────────────────────────────────────────────────────
('mamaia-beach','Mamaia','beach','Constanța','dobrogea',
 'Romania''s most famous beach resort, stretching 8km of fine golden sand between the Black Sea and Lake Siutghiol. Features modern beach clubs, water parks, world-class nightlife, and the Telegondola cable car. The Romanian Riviera at its most vibrant.',
 '/images/mamaia.jpg', 44.2667, 28.6386, 4.6,
 'Beach: year-round. Clubs: May–Sep', 'https://mamaia.ro'),

('vama-veche-beach','Vama Veche','beach','Constanța','dobrogea',
 'Romania''s beloved bohemian beach village near the Bulgarian border. Long a counterculture refuge, Vama Veche is famous for its free-spirited atmosphere, campfires on the beach, folk musicians and unpretentious bars. A beloved escape from mainstream tourism.',
 null, 43.7508, 28.5856, 4.5,
 'Year-round', null),

('eforie-nord-beach','Eforie Nord','beach','Constanța','dobrogea',
 'A classic Black Sea resort famous for its therapeutic Techirghiol Lake mud and mineral-rich waters. The resort has excellent spa and wellness infrastructure, gentle sandy beaches and a traditional Romanian seaside atmosphere.',
 null, 44.0667, 28.6333, 4.2,
 'Beach: Jun–Sep', 'https://eforie.ro'),

('eforie-sud-beach','Eforie Sud','beach','Constanța','dobrogea',
 'The quieter, more relaxed southern end of Eforie. Pristine sandy beaches with cleaner, less crowded conditions than the northern resort. Good choice for families and those seeking a traditional seaside holiday without the noise.',
 null, 44.0167, 28.6333, 4.1,
 'Beach: Jun–Sep', null),

('costinesti-beach','Costinești','beach','Constanța','dobrogea',
 'The traditional youth resort of the Romanian Black Sea, popular with students and young adults since the communist era. Clean 3km beach, camping, open-air cinema, music festivals and affordable accommodation. A rite of passage for Romanian youngsters.',
 null, 43.9167, 28.6500, 4.1,
 'Year-round (peak Jun–Sep)', null),

('neptun-beach','Neptun','beach','Constanța','dobrogea',
 'An elegant resort built in the 1960s, once a favourite of Romanian communist-era elite. Set among pine forests with well-maintained hotels and a picturesque lake. Features a mix of sandy beaches and rocky coves, plus the famous open-air Neptun Disco.',
 null, 43.8667, 28.5833, 4.2,
 'Beach: May–Oct. Hotels: year-round', null),

('olimp-beach','Olimp','beach','Constanța','dobrogea',
 'A resort between Neptun and Mangalia, known for its cleaner waters and more intimate atmosphere. Popular with families and couples. Features modern hotel complexes, a quiet beach setting and easy access to Mangalia''s historic sites.',
 null, 43.8833, 28.5833, 4.3,
 'Peak season Jun–Sep', null),

('saturn-beach','Saturn','beach','Constanța','dobrogea',
 'Part of the Mangalia resort complex, Saturn offers calm Black Sea waters perfect for swimming and water sports. The beach is backed by holiday complexes with good facilities. Less crowded than Mamaia with a more local, authentic feel.',
 null, 43.8167, 28.5667, 4.0,
 'Beach: Jun–Sep', null),

('venus-beach','Venus','beach','Constanța','dobrogea',
 'Named after the Roman goddess of love, this romantic resort features a lagoon-style beach backed by a reed-lined lake. Quieter than the major resorts, with beautiful sunsets and a relaxed Mediterranean atmosphere.',
 null, 43.8333, 28.5667, 4.1,
 'Beach: Jun–Sep', null),

('2-mai-beach','2 Mai','beach','Constanța','dobrogea',
 'A small, unspoiled fishing village just north of Vama Veche, beloved by artists, writers and those seeking authentic simplicity. Rocky and sandy coves, crystal-clear water, and minimal development. One of the Black Sea''s last truly wild beaches.',
 null, 43.7833, 28.5833, 4.4,
 'Year-round', null),

-- ── 10 UNESCO SITES ─────────────────────────────────────────────────────────
('danube-delta','Danube Delta Biosphere Reserve','unesco','Tulcea','dobrogea',
 'UNESCO World Heritage Site since 1991. Europe''s second largest delta and one of the world''s great wilderness areas. Home to over 300 bird species, 45 freshwater fish species, and unique floating reed islands. A paradise for birdwatchers, kayakers and nature lovers.',
 '/images/danube-delta.jpg', 45.1000, 29.6167, 4.9,
 'Year-round. Best Apr–Jun for birds, Jul–Aug for boats', 'https://ddbra.ro'),

('voronet-church','Voroneț Painted Church','unesco','Suceava','moldova',
 'UNESCO World Heritage Site since 1993. Known as the Sistine Chapel of the East, Voroneț is famous for its extraordinary exterior frescoes painted in the unique Voroneț Blue. The detailed Last Judgment scene on the western wall is one of the finest examples of Byzantine art.',
 '/images/voronet.jpg', 47.5167, 25.8667, 4.8,
 'Daily 09:00–18:00', null),

('humor-church','Humor Painted Monastery','unesco','Suceava','moldova',
 'UNESCO World Heritage Site since 1993. A masterpiece of Moldavian architecture (1530), Humor Monastery is renowned for its exquisite exterior frescoes in red-brown tones depicting the Siege of Constantinople and the Hymn to the Virgin.',
 null, 47.5667, 25.9833, 4.7,
 'Daily 08:00–18:00', null),

('biertan-church','Biertan Fortified Church','unesco','Sibiu','transylvania',
 'UNESCO World Heritage Site since 1993. One of the most impressive fortified churches in Transylvania, Biertan''s triple ring of defensive walls, 13 towers and magnificent Gothic church make it a highlight of the Saxon heritage route.',
 '/images/biertan.jpg', 46.1321, 24.5188, 4.7,
 'Mon–Sat 09:00–17:00, Sun 11:00–17:00', null),

('horezu-monastery','Horezu Monastery','unesco','Vâlcea','oltenia',
 'UNESCO World Heritage Site since 1993. Founded by Constantin Brâncoveanu in 1690, Horezu is the masterpiece of Brâncovenesc architecture — a unique blend of Byzantine, Ottoman, and Renaissance styles. Renowned for its intricate stone carvings and ceramic arts.',
 null, 45.1500, 23.9667, 4.8,
 'Daily 08:00–17:00', null),

('sighisoara-historic','Sighișoara Historic Centre','unesco','Mureș','transylvania',
 'UNESCO World Heritage Site since 1999. One of the few inhabited medieval citadels in Europe. The preserved historic centre with its colourful burghers'' houses, cobblestone streets, Clock Tower and Church on the Hill is a living museum of medieval Transylvania.',
 '/images/sighisoara.jpg', 46.2197, 24.7946, 4.8,
 'Freely accessible 24/7. Museums: daily 09:00–18:00', null),

('dacian-fortresses','Dacian Fortresses of Orăștie','unesco','Hunedoara','transylvania',
 'UNESCO World Heritage Site since 1999. Six Dacian fortresses (including Sarmizegetusa Regia, the Dacian capital) hidden in the Orăștie Mountains. Built 1st century BC, they represent the peak of Dacian civilisation and military architecture.',
 null, 45.6167, 23.3000, 4.6,
 'Dawn to dusk', null),

('maramures-churches','Wooden Churches of Maramureș','unesco','Maramureș','maramures',
 'UNESCO World Heritage Site since 1999. Eight extraordinary wooden churches in the Maramureș region, built in the 17th–18th centuries using traditional joinery techniques. Their soaring needle spires are an iconic feature of the local landscape.',
 '/images/maramures.jpg', 47.7500, 23.9000, 4.7,
 'Churches vary: contact local parishes', null),

('rosia-montana','Roșia Montană Mining Landscape','unesco','Alba','transylvania',
 'UNESCO World Heritage Site since 2021. Europe''s largest pre-industrial gold mining site, with 2,000 years of mining history including Roman-era underground galleries (alburnus maior). A unique cultural landscape combining ancient technology with exceptional natural scenery.',
 null, 46.3167, 23.1333, 4.5,
 'Museum: Tue–Sun 10:00–17:00', null),

('beech-forests','Ancient Beech Forests of the Carpathians','unesco','Suceava/Vâlcea','transylvania',
 'UNESCO World Heritage Site (extended 2017). Part of the transnational Ancient and Primeval Beech Forests nomination, the Romanian beech forests in Strâmbu-Băiuț (Maramureș), Șinca (Brașov) and Cheile Nerei (Caraș-Severin) represent some of Europe''s last pristine beech ecosystems.',
 '/images/carpathians.jpg', 47.6833, 24.2167, 4.8,
 'Freely accessible (protected areas)', null);
