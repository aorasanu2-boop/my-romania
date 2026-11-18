/*
# Add Barajul Paltinu and Valea Doftanei destinations

Two new destinations in Prahova county:
1. Barajul Paltinu (Paltinu Dam) - category: mountain, Prahova county, Muntenia region
2. Valea Doftanei (Doftana Valley) - category: national-park, Prahova county, Muntenia region

Both include Romanian and English descriptions, coordinates, and local image URLs.
*/

INSERT INTO destinations (slug, name, category, county, region, description, image_url, latitude, longitude, rating, opening_hours, website_url)
VALUES
(
  'barajul-paltinu',
  'Barajul Paltinu',
  'mountain',
  'Prahova',
  'muntenia',
  'Barajul Paltinu este un baraj în arc construit pe râul Prahova, în apropierea orașului Câmpina. Construit între 1971 și 1972, barajul are o înălțime de 108 metri și formează lacul de acumulare Paltinu, unul dintre cele mai frumoase lacuri de munte din zona Munteniei. Zona oferă peisaje spectaculoase, cu păduri de conifere și foioase care coboară până la malul apei. Este un loc popular pentru drumeții, pescuit sportiv și picnic, fiind ușor accesibil din Ploiești și București. Drumul forestier de pe malul lacului oferă priveliști panoramice asupra apei cristaline și a pereților muntoși. În apropiere se află Mănăstirea Paltinu, construită în secolul XVII, un loc de liniște și spiritualitate printre munți.',
  '/paltinu-dam.webp',
  45.1833,
  25.7833,
  4.6,
  'Acces liber pe tot parcursul anului',
  NULL
),
(
  'valea-doftanei',
  'Valea Doftanei',
  'national-park',
  'Prahova',
  'muntenia',
  'Valea Doftanei este o zonă muntoasă nealterată situată în Munții Doftanei, parte din Carpații Meridionali. Râul Doftana curge printr-o vale sălbatică cu ape cristaline, cascade mici și păduri dese de fag și conifere. Zona este recunoscută pentru biodiversitatea ridicată, fiind habitat pentru cerbi, urși, lupi și numeroase specii de păsări răpitoare. Traseele marcate duc spre vârfuri precum Vârful Doftana (1.480m) și spre platoul muntos cu priveliști panoramice asupra Văii Prahovei. Valea Doftanei este ideală pentru drumeții, mountain biking, observarea faunei și fotografie de natură. Este o destinație perfectă pentru cei care caută liniște departe de aglomerația Văii Prahovei, la doar 2 ore de București.',
  '/valea-doftanei.webp',
  45.2167,
  25.8500,
  4.7,
  'Acces liber pe tot parcursul anului',
  NULL
)
ON CONFLICT (slug) DO NOTHING;
