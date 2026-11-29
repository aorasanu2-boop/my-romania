import type { Route } from "./router";
import type { Lang } from "./types";

export interface BlogArticle {
  slug: string;
  title: Record<Lang, string>;
  metaDescription: Record<Lang, string>;
  heroImage: string;
  ogImage: string;
  publishedAt: string;
  readTime: string;
  category: Record<Lang, string>;
  author: string;
  content: Record<Lang, BlogBlock[]>;
}

export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "things-to-do-in-brasov",
    title: {
      en: "Top 10 Things to Do in Brașov, Romania",
      ro: "Top 10 lucruri de făcut în Brașov, România",
      de: "Top 10 Dinge, die man in Brașov, Rumänien tun kann",
      fr: "Top 10 choses à faire à Brașov, Roumanie",
    },
    metaDescription: {
      en: "The best things to do in Brașov: the Black Church, Rope Street, Tâmpa Mountain, Bran Castle and more, plus tips on getting there and when to go.",
      ro: "Cele mai bune lucruri de făcut în Brașov: Biserica Neagră, Strada Sforii, Muntele Tâmpa, Castelul Bran și altele, plus sfaturi despre cum să ajungi și când să mergi.",
      de: "Die besten Dinge in Brașov: die Schwarze Kirche, die Seilstraße, der Tâmpa-Berg, Schloss Bran und mehr, plus Tipps zur Anreise und besten Reisezeit.",
      fr: "Les meilleures choses à faire à Brașov : l'Église Noire, la rue de la Corde, le mont Tâmpa, le château de Bran et plus, avec des conseils pour s'y rendre et quand y aller.",
    },
    heroImage: "/images/brasov-council-square.jpg",
    ogImage: "/images/brasov-council-square.jpg",
    publishedAt: "2026-10-09",
    readTime: "8 min",
    category: {
      en: "Travel Guide",
      ro: "Ghid de călătorie",
      de: "Reiseführer",
      fr: "Guide de voyage",
    },
    author: "Adrian-Nicolae Orășanu",
    content: {
      en: [
        { type: "heading", text: "Why visit Brașov" },
        { type: "paragraph", text: "Brașov is the easiest place in Romania to see medieval Transylvania, mountains and castles in one trip. Its old town sits right under the forested slopes of Tâmpa Mountain, with colourful Saxon houses, Gothic churches and old city walls you can walk along." },
        { type: "paragraph", text: "It also makes a perfect base. Bran Castle, Râșnov Citadel and the ski slopes of Poiana Brașov are all a short drive away. Here are the 10 things you should not miss." },
        { type: "heading", text: "Top 10 things to do in Brașov" },
        { type: "list", items: [
          "Council Square (Piața Sfatului). The heart of the old town, lined with cafes and pastel houses. The Council House in the middle, once the town hall, is now a history museum. In December it hosts one of Romania's best-loved Christmas markets.",
          "The Black Church. Romania's most famous Gothic church, built mainly in the 14th and 15th centuries. Its walls were blackened in the Great Fire of 1689, which gave it its name. Check the schedule for organ concerts in the warmer months.",
          "Rope Street (Strada Sforii). One of the narrowest streets in Europe, just over a metre wide in places. It takes a minute to walk and makes a great photo.",
          "Tâmpa Mountain. Ride the cable car or hike about an hour through the forest to the top. You get the classic view of the old town next to the big Brașov sign.",
          "The White Tower and the Black Tower. Two towers from the old city fortifications, a short climb above the walls. Go at sunset for the best light over the red roofs.",
          "Catherine's Gate. A 16th-century gate with four small corner turrets. It is the only original city gate still standing.",
          "The Șchei district. The historic Romanian quarter, outside the old Saxon walls. Visit St Nicholas Church and the museum of the First Romanian School next to it.",
          "Poiana Brașov. Romania's best-known ski resort, about 12 km from the city. In summer it is a good starting point for mountain hikes.",
          "Bran Castle. About 30 km away, it is famous as \"Dracula's Castle\". The link to Vlad the Impaler is mostly legend, but the castle and its views are worth the trip.",
          "Râșnov Citadel. A medieval hilltop fortress about 15 km from Brașov, built so villagers could shelter during attacks. Combine it with Bran on the same day.",
        ]},
        { type: "heading", text: "Getting there and when to go" },
        { type: "paragraph", text: "Most visitors fly into Bucharest and take the train to Brașov, which takes about 2.5 to 3 hours. By car the trip is around 3 hours, often longer on weekends when the mountain road is busy. Brașov also has its own airport at Ghimbav, just outside the city, with a smaller choice of flights." },
        { type: "list", items: [
          "May to September: hiking, old town walks, day trips to Bran and Râșnov",
          "December: the Christmas market in Council Square",
          "January to March: skiing in Poiana Brașov",
        ]},
        { type: "heading", text: "Practical tips" },
        { type: "list", items: [
          "Stay in or near the old town. Most sights are within walking distance, so you will not need a car for the city itself.",
          "Wear comfortable shoes. The old town streets are cobbled and the towers and Tâmpa involve climbs.",
          "Check opening hours before you go. Castles, museums and the Tâmpa cable car change hours by season and sometimes close for maintenance.",
          "Respect the bears. Brown bears live in the forests around Brașov and are sometimes seen near the edge of the city. Keep your distance and never feed them.",
          "Try the local food. Order sarmale, a sour soup (ciorbă) and papanași for dessert.",
        ]},
        { type: "paragraph", text: "Plan the rest of your trip with our [[Restaurants page|restaurants]], our [[Castles guide|experiences/castles]] and our free [[itinerary planner|itinerary]]." },
      ],
      ro: [
        { type: "heading", text: "De ce să vizitezi Brașov" },
        { type: "paragraph", text: "Brașov este cel mai ușor loc din România în care poți vedea Transilvania medievală, munți și castele într-o singură călătorie. Orașul vechi stă chiar la poalele versanților împăduriți ai Muntelui Tâmpa, cu case săsești colorate, biserici gotice și ziduri vechi pe care poți merge." },
        { type: "paragraph", text: "Este și o bază perfectă. Castelul Bran, Cetatea Râșnov și pârtiile de schi din Poiana Brașov sunt toate la o scurtă plimbare cu mașina. Iată 10 lucruri pe care nu trebuie să le ratezi." },
        { type: "heading", text: "Top 10 lucruri de făcut în Brașov" },
        { type: "list", items: [
          "Piața Sfatului. Inima orașului vechi, plină de cafenele și case pastelate. Casa Sfatului din mijloc, odinioară primărie, este acum un muzeu de istorie. În decembrie găzduiește unul dintre cele mai iubite târguri de Crăciun din România.",
          "Biserica Neagră. Cea mai faimoasă biserică gotică din România, construită mainly în secolele XIV și XV. Zidurile i-au fost înnegrite în Marele Incendiu din 1689, de unde și numele. Verifică programul pentru concerte de orgă în lunile calde.",
          "Strada Sforii. Una dintre cele mai înguste străzi din Europa, cu puțin peste un metru lățime în unele locuri. O parcurgi într-un minut și iese o poză grozavă.",
          "Muntele Tâmpa. Urcă cu telecabina sau drumețe cam o oră prin pădure până sus. Ai privelișea clasică a orașului vechi lângă literele mari BRAȘOV.",
          "Turnul Alb și Turnul Negru. Două turnuri din vechile fortificații ale orașului, o scurtă urcare deasupra zidurilor. Mergi la apus pentru cea mai bună lumină peste acoperișurile roșii.",
          "Poarta Ecaterinei. O poartă din secolul XVI cu patru mici turnuri de colț. Este singura poartă originală a orașului care mai stă în picioare.",
          "Cartierul Șchei. Cartierul istoric românesc, dincolo de vechile ziduri săsești. Vizitează Biserica Sfântul Nicolae și muzeul Primei Școli Românești de lângă ea.",
          "Poiana Brașov. Cea mai cunoscută stațiune de schi din România, la aproximativ 12 km de oraș. Vara e un bun punct de plecare pentru drumeții în munte.",
          "Castelul Bran. La aproximativ 30 km distanță, e faimos ca „Castelul lui Dracula”. Legătura cu Vlad Țepeș e mai degrabă legendă, dar castelul și priveliștile merită drumul.",
          "Cetatea Râșnov. O fortăreață medievală pe deal, la aproximativ 15 km de Brașov, construită ca să se adăpostească sătenii în timpul atacurilor. Combin-o cu Bran în aceeași zi.",
        ]},
        { type: "heading", text: "Cum ajungi și când să mergi" },
        { type: "paragraph", text: "Majoritatea vizitatorilor zboară în București și iau trenul până la Brașov, călătoria durează cam 2,5–3 ore. Cu mașina durează în jur de 3 ore, adesea mai mult la weekend când drumul de munte e aglomerat. Brașov are și propriul aeroport la Ghimbav, chiar lângă oraș, cu o ofertă mai restrânsă de zboruri." },
        { type: "list", items: [
          "Mai–septembrie: drumeții, plimbări prin orașul vechi, excursii de o zi la Bran și Râșnov",
          "Decembrie: târgul de Crăciun din Piața Sfatului",
          "Ianuarie–martie: schi în Poiana Brașov",
        ]},
        { type: "heading", text: "Sfaturi practice" },
        { type: "list", items: [
          "Stai în sau lângă orașul vechi. Majoritatea obiectivelor sunt pe jos, deci nu ai nevoie de mașină pentru oraș în sine.",
          "Poartă încălțăminte confortabilă. Străzile din orașul vechi sunt pavate cu piatră cubică, iar turnurile și Tâmpa implică urcușuri.",
          "Verifică orele de vizitare înainte să mergi. Castelele, muzeele și telecabina Tâmpa își schimbă programul după sezon și uneori se închid pentru mentenanță.",
          "Respectă urșii. Urșii bruni trăiesc în pădurile din jurul Brașovului și uneori sunt văzuți la marginea orașului. Păstrează distanța și nu-i hrăni niciodată.",
          "Încearcă mâncarea locală. Comandă sarmale, o ciorbă acră și papanași la desert.",
        ]},
        { type: "paragraph", text: "Planifică restul călătoriei tale cu [[pagina de Restaurante|restaurants]], [[ghidul de Castele|experiences/castles]] și [[planificatorul nostru gratuit de itinerarii|itinerary]]." },
      ],
      de: [
        { type: "heading", text: "Warum Brașov besuchen" },
        { type: "paragraph", text: "Brașov ist der einfachste Ort in Rumänien, um mittelalterliches Transsilvanien, Berge und Burgen in einer Reise zu sehen. Die Altstadt liegt direkt unter den bewaldeten Hängen des Tâmpa-Berges, mit bunten sächsischen Häusern, gotischen Kirchen und alten Stadtmauern, auf denen man entlanggehen kann." },
        { type: "paragraph", text: "Es ist auch eine perfekte Basis. Burg Bran, Zitadelle Râșnov und die Skipisten von Poiana Brașov sind alle eine kurze Fahrt entfernt. Hier sind 10 Dinge, die du nicht verpassen darfst." },
        { type: "heading", text: "Top 10 Dinge in Brașov" },
        { type: "list", items: [
          "Ratplatz (Piața Sfatului). Das Herz der Altstadt, gesäumt von Cafés und Pastellhäusern. Das Rathaus in der Mitte ist jetzt ein Geschichtsmuseum. Im Dezember beherbergt es einen der beliebtesten Weihnachtsmärkte Rumäniens.",
          "Die Schwarze Kirche. Die berühmteste gotische Kirche Rumäniens, hauptsächlich im 14. und 15. Jahrhundert erbaut. Ihre Wände wurden im Großen Brand von 1689 geschwärzt. Im Sommer gibt es Orgelkonzerte.",
          "Seilstraße (Strada Sforii). Eine der engsten Straßen Europas, nur gut einen Meter breit. Man geht sie in einer Minute — ein tolles Foto.",
          "Tâmpa-Berg. Fahre mit der Seilbahn oder wandere etwa eine Stunde durch den Wald nach oben. Du hast den klassischen Blick auf die Altstadt neben dem großen Brașov-Schriftzug.",
          "Der Weiße und der Schwarze Turm. Zwei Türme der alten Stadtbefestigungen. Gehe zum Sonnenuntergang für das beste Licht über den roten Dächern.",
          "Katharinentor. Ein Tor aus dem 16. Jahrhundert mit vier kleinen Ecktürmchen. Es ist das einzige erhaltene Stadttor.",
          "Das Șchei-Viertel. Das historische rumänische Viertel außerhalb der sächsischen Mauern. Besuche die Nikolauskirche und das Museum der Ersten Rumänischen Schule daneben.",
          "Poiana Brașov. Rumäniens bekanntester Skiort, ca. 12 km entfernt. Im Sommer guter Ausgangspunkt für Bergwanderungen.",
          "Burg Bran. Etwa 30 km entfernt, berühmt als „Draculas Burg”. Die Verbindung zu Vlad dem Pfähler ist meist Legende, aber die Burg und die Aussicht lohnen sich.",
          "Zitadelle Râșnov. Eine mittelalterliche Bergfestung ca. 15 km von Brașov. Kombiniere sie mit Bran am selben Tag.",
        ]},
        { type: "heading", text: "Anreise und beste Reisezeit" },
        { type: "paragraph", text: "Die meisten Besucher fliegen nach Bukarest und nehmen den Zug nach Brașov, was etwa 2,5 bis 3 Stunden dauert. Mit dem Auto dauert es rund 3 Stunden. Brașov hat auch einen eigenen Flughafen in Ghimbav mit einer kleineren Flugauswahl." },
        { type: "list", items: [
          "Mai bis September: Wandern, Altstadtrundgänge, Tagesausflüge zu Bran und Râșnov",
          "Dezember: der Weihnachtsmarkt am Ratplatz",
          "Januar bis März: Skifahren in Poiana Brașov",
        ]},
        { type: "heading", text: "Praktische Tipps" },
        { type: "list", items: [
          "Übernachte in oder nahe der Altstadt. Die meisten Sehenswürdigkeiten sind zu Fuß erreichbar.",
          "Trage bequeme Schuhe. Die Altstadtgassen sind gepflastert und die Türme und Tâmpa erfordern Aufstiege.",
          "Prüfe die Öffnungszeiten. Burgen, Museen und die Tâmpa-Seilbahn ändern sie je nach Saison.",
          "Respektiere die Bären. Braunbären leben in den Wäldern um Brașov und werden manchmal am Stadtrand gesehen. Halte Abstand und füttere sie nie.",
          "Probiere das lokale Essen. Bestelle Sarmale, eine saure Suppe (Ciorbă) und Papanași als Dessert.",
        ]},
        { type: "paragraph", text: "Plane den Rest deiner Reise mit unserer [[Restaurants-Seite|restaurants]], unserem [[Burgen-Guide|experiences/castles]] und unserem kostenlosen [[Reiseplaner|itinerary]]." },
      ],
      fr: [
        { type: "heading", text: "Pourquoi visiter Brașov" },
        { type: "paragraph", text: "Brașov est l'endroit le plus facile en Roumanie pour voir la Transylvanie médiévale, les montagnes et les châteaux en un seul voyage. La vieille ville se trouve au pied des pentes boisées du mont Tâmpa, avec ses maisons saxonnes colorées, ses églises gothiques et ses remparts que l'on peut longer." },
        { type: "paragraph", text: "C'est aussi une base parfaite. Le château de Bran, la citadelle de Râșnov et les pistes de ski de Poiana Brașov sont tous à courte distance en voiture. Voici 10 choses à ne pas manquer." },
        { type: "heading", text: "Top 10 choses à faire à Brașov" },
        { type: "list", items: [
          "Place du Conseil (Piața Sfatului). Le cœur de la vieille ville, bordé de cafés et de maisons pastel. La Maison du Conseil, ancien hôtel de ville, est aujourd'hui un musée d'histoire. En décembre, elle accueint l'un des marchés de Noël les plus aimés de Roumanie.",
          "L'Église Noire. La plus célèbre église gothique de Roumanie, construite aux XIVe et XVe siècles. Ses murs ont été noircis lors du Grand Incendie de 1689. Consultez le programme des concerts d'orgue en été.",
          "Rue de la Corde (Strada Sforii). L'une des rues les plus étroites d'Europe, à peine plus d'un mètre de large par endroits. Une minute à pied — une grande photo.",
          "Mont Tâmpa. Prenez le téléphérique ou marchez environ une heure dans la forêt jusqu'au sommet. Vous aurez la vue classique sur la vieille ville à côté du grand panneau BRAȘOV.",
          "La Tour Blanche et la Tour Noire. Deux tours des anciennes fortifications. Allez-y au coucher du soleil pour la meilleure lumière sur les toits rouges.",
          "Porte Catherine. Une porte du XVIe siècle avec quatre petites tourelles d'angle. C'est la seule porte originale encore debout.",
          "Le quartier Șchei. Le quartier historique roumain, hors des remparts saxons. Visitez l'église Saint-Nicolas et le musée de la Première École Roumaine.",
          "Poiana Brașov. La station de ski la plus connue de Roumanie, à environ 12 km. En été, bon point de départ pour les randonnées en montagne.",
          "Château de Bran. À environ 30 km, célèbre comme « le château de Dracula ». Le lien avec Vlad l'Empaleur est surtout une légende, mais le château et ses vues valent le détour.",
          "Citadelle de Râșnov. Une forteresse médiévale sur une colline à environ 15 km de Brașov. Combinable avec Bran le même jour.",
        ]},
        { type: "heading", text: "Comment s'y rendre et quand y aller" },
        { type: "paragraph", text: "La plupart des visiteurs volent vers Bucarest et prennent le train pour Brașov, ce qui prend environ 2,5 à 3 heures. En voiture, le trajet dure environ 3 heures. Brașov a aussi son propre aéroport à Ghimbav, avec un choix de vols plus limité." },
        { type: "list", items: [
          "Mai à septembre : randonnée, promenades en vieille ville, excursions à Bran et Râșnov",
          "Décembre : le marché de Noël sur la Place du Conseil",
          "Janvier à mars : ski à Poiana Brașov",
        ]},
        { type: "heading", text: "Conseils pratiques" },
        { type: "list", items: [
          "Logez dans ou près de la vieille ville. La plupart des sites sont accessibles à pied.",
          "Portez des chaussures confortables. Les rues de la vieille ville sont pavées et les tours et Tâmpa impliquent des montées.",
          "Vérifiez les horaires d'ouverture. Les châteaux, musées et le téléphérique de Tâmpa changent selon la saison.",
          "Respectez les ours. Les ours bruns vivent dans les forêts autour de Brașov. Gardez vos distances et ne les nourrissez jamais.",
          "Essayez la cuisine locale. Commandez sarmale, une soupe aigre (ciorbă) et des papanași comme dessert.",
        ]},
        { type: "paragraph", text: "Planifiez le reste de votre voyage avec notre [[page des Restaurants|restaurants]], notre [[guide des Châteaux|experiences/castles]] et notre [[planificateur gratuit d’itinéraires|itinerary]]." },
      ],
    },
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find(a => a.slug === slug);
}

export function parseInlineLinks(text: string): Array<{ text: string; route?: Route }> {
  const parts: Array<{ text: string; route?: Route }> = [];
  const regex = /\[\[([^|]+)\|([^\]]+)\]\]/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push({ text: text.slice(lastIdx, match.index) });
    }
    const label = match[1];
    const routePath = match[2];
    let route: Route | undefined;
    if (routePath === "restaurants") route = { name: "restaurants" };
    else if (routePath === "itinerary") route = { name: "itinerary" };
    else if (routePath === "experiences/castles") route = { name: "experiences", tab: "castles" };
    else if (routePath === "explore") route = { name: "explore" };
    else if (routePath === "gastronomy") route = { name: "gastronomy" };
    else if (routePath === "map") route = { name: "map" };
    parts.push({ text: label, route });
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < text.length) {
    parts.push({ text: text.slice(lastIdx) });
  }
  return parts;
}

export function renderArticleHTML(article: BlogArticle, lang: Lang): string {
  const blocks = article.content[lang] || article.content.en;
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === "heading") {
      parts.push(`<h2>${block.text}</h2>`);
    } else if (block.type === "paragraph") {
      let html = block.text.replace(/\[\[([^|]+)\|([^\]]+)\]\]/g, (_m, label, routePath) => {
        const url = routePath === "restaurants" ? "/restaurants/"
          : routePath === "itinerary" ? "/itinerary/"
          : routePath === "experiences/castles" ? "/experiences/castles/"
          : routePath === "explore" ? "/explore/"
          : routePath === "gastronomy" ? "/gastronomy/"
          : routePath === "map" ? "/map/"
          : "/";
        return `<a href="${url}">${label}</a>`;
      });
      parts.push(`<p>${html}</p>`);
    } else if (block.type === "list") {
      const items = block.items.map((item) => {
        let html = item.replace(/\[\[([^|]+)\|([^\]]+)\]\]/g, (_m, label, routePath) => {
          const url = routePath === "restaurants" ? "/restaurants/"
            : routePath === "itinerary" ? "/itinerary/"
            : routePath === "experiences/castles" ? "/experiences/castles/"
            : routePath === "explore" ? "/explore/"
            : routePath === "gastronomy" ? "/gastronomy/"
            : routePath === "map" ? "/map/"
            : "/";
          return `<a href="${url}">${label}</a>`;
        });
        return `<li>${html}</li>`;
      });
      parts.push(`<ol>${items.join("")}</ol>`);
    }
  }
  return parts.join("\n");
}
