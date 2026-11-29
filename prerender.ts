import type { Plugin } from "vite";
import fs from "node:fs";
import path from "node:path";
import { HIKING_ROUTES } from "./src/lib/hiking-data.js";
import type { HikingRoute } from "./src/lib/types.js";

const SITE_URL = "https://discovermyromania.ro";

function urlPath(path: string): string {
  return path === "/" ? path : `${path}/`;
}

interface RouteMeta {
  path: string;
  title: string;
  description: string;
  robots: string;
  content?: string;
}

const STATIC_ROUTES: RouteMeta[] = [
  { path: "/", title: "Romania Travel Guide: Places to Visit | My Romania", description: "Discover Romania tourism, from the Carpathian Mountains and Transylvanian castles to the Danube Delta and Black Sea. Plan your Romania travel with our interactive guide.", robots: "index, follow" },
  { path: "/map", title: "Interactive Map of Romania | Regions, Attractions & Places to Visit", description: "Explore an interactive map of Romania's historic regions, landmarks, natural wonders, cities, beaches and mountain destinations.", robots: "index, follow" },
  { path: "/explore", title: "Explore Romania Destinations | Castles, Mountains, Beaches & UNESCO Sites", description: "Find the best places to visit in Romania, including castles, ski resorts, beaches, UNESCO heritage sites, cities and national parks.", robots: "index, follow" },
  { path: "/itinerary", title: "Romania Trip Planner | Create Your Perfect Travel Itinerary", description: "Build a personalized Romania travel itinerary around mountains, castles, food, culture, nature and the Black Sea coast.", robots: "index, follow" },
  { path: "/routes", title: "Hiking & Cycling Routes in Romania | Carpathian Trails & Outdoor Travel", description: "Explore hiking, cycling and outdoor routes across Romania, from the Fagaras and Bucegi Mountains to the Danube Delta.", robots: "index, follow" },
  { path: "/experiences", title: "Romania Travel Experiences | Castles, Beaches, Ski Resorts & UNESCO", description: "Discover memorable Romania travel experiences, including Transylvanian castles, painted churches, ski resorts, beaches and wild landscapes.", robots: "index, follow" },
  { path: "/experiences/castles", title: "Castles of Romania | Transylvanian Fortresses & Royal Palaces", description: "Explore Romania's most magnificent castles — Bran, Peles, Corvin and more Transylvanian fortresses and royal residences.", robots: "index, follow" },
  { path: "/experiences/ski", title: "Ski Resorts in Romania | Carpathian Winter Sports & Mountain Slopes", description: "Discover Romania's top ski resorts in the Carpathian Mountains — Predeal, Poiana Brasov, Sinaia, Busteni and more.", robots: "index, follow" },
  { path: "/experiences/beaches", title: "Black Sea Beaches in Romania | Mamaia, Vama Veche & Coastal Resorts", description: "Explore Romania's Black Sea coast — sun-kissed beaches at Mamaia, Vama Veche, Eforie and the Romanian riviera.", robots: "index, follow" },
  { path: "/experiences/unesco", title: "UNESCO World Heritage Sites in Romania | Painted Churches, Fortresses & Delta", description: "Discover Romania's 10 UNESCO World Heritage sites — painted churches of Bucovina, Danube Delta, Sighisoara and more.", robots: "index, follow" },
  { path: "/gastronomy", title: "Romanian Food & Wine | Traditional Dishes, Regions & Travel Guide", description: "Taste Romania through traditional dishes, local ingredients and indigenous wines, from sarmale and mamaliga to regional specialties.", robots: "index, follow" },
  { path: "/tools", title: "Romania Travel Tools | Currency, Transport, Weather & Useful Information", description: "Prepare for travel in Romania with practical tools and information about currency, transport, weather, emergencies and local travel.", robots: "index, follow" },
  { path: "/hotels", title: "Hotels in Romania | Places to Stay Near Top Destinations", description: "Find places to stay in Romania near castles, mountain resorts, cities, beaches and other popular travel destinations.", robots: "index, follow" },
  { path: "/restaurants", title: "Restaurants in Romania | Where to Eat Romanian Food", description: "Discover restaurants across Romania and find places to enjoy traditional Romanian cuisine, regional dishes and local dining.", robots: "index, follow" },
  { path: "/events", title: "Events in Romania | Festivals, Culture & Things to Do", description: "Find festivals, cultural events and seasonal things to do across Romania, from historic cities to mountain and coastal destinations.", robots: "index, follow" },
  { path: "/marketplace", title: "Romanian Products & Souvenirs | Local Food, Wine & Crafts", description: "Shop Romanian local products, traditional crafts, regional food, wine and meaningful souvenirs from across the country.", robots: "index, follow" },
  { path: "/about", title: "About My Romania | Independent Travel Guide", description: "Learn about My Romania, an independent travel guide to Romanian destinations, culture, cuisine, and outdoor experiences.", robots: "index, follow" },
  { path: "/contact", title: "Contact My Romania | Get in Touch", description: "Contact My Romania with questions, feedback, corrections, or partnership inquiries.", robots: "index, follow" },
  { path: "/sources", title: "Sources & References | My Romania", description: "Review the sources and references used for My Romania destination, trail, and cultural content.", robots: "index, follow" },
  { path: "/editorial-policy", title: "Editorial Policy | My Romania", description: "Learn how My Romania creates, reviews, sources, and corrects its independent travel content.", robots: "index, follow" },
  { path: "/affiliate-disclosure", title: "Affiliate Disclosure | My Romania", description: "How My Romania earns commission through GetYourGuide affiliate links and widgets, and how that affects the content on this site.", robots: "index, follow" },
  { path: "/privacy-policy", title: "Privacy & Cookies Policy | My Romania", description: "What personal data My Romania collects, why, which third-party services the site uses, and how to exercise your rights under the GDPR.", robots: "index, follow" },
  { path: "/blog", title: "Romania Travel Blog | Guides, Tips & Stories | My Romania", description: "Travel guides, tips and stories about Romania — from Brașov and Transylvania to the Black Sea coast, with practical advice for every visitor.", robots: "index, follow" },
  { path: "/blog/things-to-do-in-brasov", title: "Top 10 Things to Do in Brașov, Romania (2026 Guide) | My Romania", description: "The best things to do in Brașov: the Black Church, Rope Street, Tâmpa Mountain, Bran Castle and more, plus tips on getting there and when to go.", robots: "index, follow" },
];

const DESTINATION_SLUGS = [
  "2-mai-beach", "azuga-ski", "barajul-paltinu", "beech-forests", "biertan-church",
  "bran-castle", "busteni-ski", "cavnic-ski", "corvin-castle", "costinesti-beach",
  "dacian-fortresses", "danube-delta", "durau-ski", "eforie-nord-beach", "eforie-sud-beach",
  "fagaras-fortress", "harghita-bai", "horezu-monastery", "humor-church", "mamaia-beach",
  "maramures-churches", "neamt-fortress", "neptun-beach", "olimp-beach", "peles-castle",
  "poiana-brasov", "predeal-ski", "rasnov-citadel", "rosia-montana", "rupea-citadel",
  "saturn-beach", "sighisoara-citadel", "sighisoara-historic", "sinaia-ski", "straja-ski",
  "suceava-fortress", "targoviste-court", "valea-doftanei", "vama-veche-beach",
  "vatra-dornei-ski", "venus-beach", "voronet-church",
];

const ROUTE_SLUGS = [
  "creasta-fagaras", "apuseni-cetatile-ponorului", "bucegi-platoul", "retezat-gemenele",
  "ceahlau-toaca", "busteni-babele-sfinxul", "balea-lake-capra-lake", "prapastiile-zarnestilor",
  "poiana-pelegii-bucura-lake", "durau-toaca-peak", "padis-cetatile-ponorului",
  "busteni-jepii-mici-caraiman", "negoiu-peak",
];

function formatSlug(slug: string): string {
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

const BLOG_ARTICLE_CONTENT = `<section>
<h1>Top 10 Things to Do in Brașov, Romania</h1>
<h2>Why visit Brașov</h2>
<p>Brașov is the easiest place in Romania to see medieval Transylvania, mountains and castles in one trip. Its old town sits right under the forested slopes of Tâmpa Mountain, with colourful Saxon houses, Gothic churches and old city walls you can walk along.</p>
<p>It also makes a perfect base. Bran Castle, Râșnov Citadel and the ski slopes of Poiana Brașov are all a short drive away. Here are the 10 things you should not miss.</p>
<h2>Top 10 things to do in Brașov</h2>
<ol>
<li>Council Square (Piața Sfatului). The heart of the old town, lined with cafes and pastel houses. The Council House in the middle, once the town hall, is now a history museum. In December it hosts one of Romania's best-loved Christmas markets.</li>
<li>The Black Church. Romania's most famous Gothic church, built mainly in the 14th and 15th centuries. Its walls were blackened in the Great Fire of 1689, which gave it its name. Check the schedule for organ concerts in the warmer months.</li>
<li>Rope Street (Strada Sforii). One of the narrowest streets in Europe, just over a metre wide in places. It takes a minute to walk and makes a great photo.</li>
<li>Tâmpa Mountain. Ride the cable car or hike about an hour through the forest to the top. You get the classic view of the old town next to the big Brașov sign.</li>
<li>The White Tower and the Black Tower. Two towers from the old city fortifications, a short climb above the walls. Go at sunset for the best light over the red roofs.</li>
<li>Catherine's Gate. A 16th-century gate with four small corner turrets. It is the only original city gate still standing.</li>
<li>The Șchei district. The historic Romanian quarter, outside the old Saxon walls. Visit St Nicholas Church and the museum of the First Romanian School next to it.</li>
<li>Poiana Brașov. Romania's best-known ski resort, about 12 km from the city. In summer it is a good starting point for mountain hikes.</li>
<li>Bran Castle. About 30 km away, it is famous as "Dracula's Castle". The link to Vlad the Impaler is mostly legend, but the castle and its views are worth the trip.</li>
<li>Râșnov Citadel. A medieval hilltop fortress about 15 km from Brașov, built so villagers could shelter during attacks. Combine it with Bran on the same day.</li>
</ol>
<h2>Getting there and when to go</h2>
<p>Most visitors fly into Bucharest and take the train to Brașov, which takes about 2.5 to 3 hours. By car the trip is around 3 hours, often longer on weekends when the mountain road is busy. Brașov also has its own airport at Ghimbav, just outside the city, with a smaller choice of flights.</p>
<ol>
<li>May to September: hiking, old town walks, day trips to Bran and Râșnov</li>
<li>December: the Christmas market in Council Square</li>
<li>January to March: skiing in Poiana Brașov</li>
</ol>
<h2>Practical tips</h2>
<ol>
<li>Stay in or near the old town. Most sights are within walking distance, so you will not need a car for the city itself.</li>
<li>Wear comfortable shoes. The old town streets are cobbled and the towers and Tâmpa involve climbs.</li>
<li>Check opening hours before you go. Castles, museums and the Tâmpa cable car change hours by season and sometimes close for maintenance.</li>
<li>Respect the bears. Brown bears live in the forests around Brașov and are sometimes seen near the edge of the city. Keep your distance and never feed them.</li>
<li>Try the local food. Order sarmale, a sour soup (ciorbă) and papanași for dessert.</li>
</ol>
<p>Plan the rest of your trip with our <a href="/restaurants/">Restaurants page</a>, our <a href="/experiences/castles/">Castles guide</a> and our free <a href="/itinerary/">itinerary planner</a>.</p>
</section>`;

const BLOG_LIST_CONTENT = `<section>
<h1>Romania Travel Blog</h1>
<p>Guides, tips and stories to help you plan the perfect Romania trip.</p>
<a href="/blog/things-to-do-in-brasov/"><h2>Top 10 Things to Do in Brașov, Romania</h2></a>
<p>The best things to do in Brașov: the Black Church, Rope Street, Tâmpa Mountain, Bran Castle and more, plus tips on getting there and when to go.</p>
</section>`;

const HOME_CONTENT = `<section>
<h1>Discover Romania</h1>
<h2>Explore the Carpathians</h2>
<p>Hike 2,500m peaks, wild ridges above the clouds, and landscapes untouched for centuries.</p>
<h2>Castles of Transylvania</h2>
<p>Bran, Peleș, Corvin — royal fortresses that defined a civilization.</p>
<h2>The Danube Delta</h2>
<p>A UNESCO World Heritage Site — 300+ bird species, ancient forest channels and pristine nature.</p>
<h2>Black Sea Riviera</h2>
<p>Sun-kissed beaches at Mamaia, Vama Veche and the healing mineral resorts of Eforie.</p>
</section>
<section>
<h2>Explore by Category</h2>
<ul>
<li><h3>Trip Planner</h3><p>Day-by-day trip plans</p></li>
<li><h3>Routes</h3><p>Hiking, cycling and ski adventures</p></li>
<li><h3>UNESCO Sites</h3><p>World heritage wonders</p></li>
<li><h3>Interactive Map</h3><p>All 8 regions at a glance</p></li>
<li><h3>Events</h3><p>Festivals and cultural happenings</p></li>
<li><h3>Gastronomy</h3><p>Romanian cuisine and indigenous wines</p></li>
</ul>
</section>
<section>
<h2>Editor's Highlights</h2>
<ul>
<li><h3>Via Transilvanica</h3><p>A trail of about 1,400 km, from Putna to Drobeta-Turnu Severin</p></li>
<li><h3>Painted Churches of Bucovina</h3><p>UNESCO World Heritage since 1993</p></li>
<li><h3>Predeal and Poiana Brasov</h3><p>Ski Resorts, Bucegi and Postavaru Mountains</p></li>
<li><h3>Danube Delta</h3><p>UNESCO, 300+ bird species, Europe's second-largest delta</p></li>
</ul>
</section>
<section>
<h2>Discover Prahova</h2>
<h3>Barajul Paltinu</h3>
<p>A 108m arch dam on the Doftana River, forming a crystal-clear mountain lake surrounded by steep forested slopes. Perfect for hiking, fishing, and quiet picnics.</p>
<h3>Valea Doftanei</h3>
<p>A pristine mountain valley with crystal-clear waters, cascading streams, and dense forests. Home to deer, bears, and golden eagles — ideal for hiking and wildlife watching.</p>
</section>
<section>
<h2>Plan Your Romania Trip</h2>
<p>Tell us your interests — mountains, castles, wine, culture — and how many days you have. Our planner suggests a day-by-day itinerary.</p>
</section>
<section>
<h2>8 Historic Regions</h2>
<p>Each region tells a different story — from medieval Transylvania to the mystical Danube Delta.</p>
</section>
<section>
<h2>Romania is waiting for you.</h2>
<p>From the Carpathian peaks to the Black Sea coast, every journey tells a new story.</p>
</section>`;

function buildJsonLd(meta: RouteMeta): string {
  const url = `${SITE_URL}${urlPath(meta.path)}`;
  const isHome = meta.path === "/";
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": isHome ? "WebSite" : "WebPage",
    name: meta.title,
    description: meta.description,
    url,
    isPartOf: { "@type": "WebSite", name: "My Romania", url: SITE_URL },
  };
  if (isHome) {
    (schema as Record<string, unknown>)["potentialAction"] = {
      "@type": "SearchAction",
      target: `${SITE_URL}/explore/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    };
  }
  return JSON.stringify([schema]);
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function readEnvValue(key: string): string | undefined {
  if (process.env[key]) return process.env[key];
  try {
    const raw = fs.readFileSync(path.resolve(process.cwd(), ".env"), "utf-8");
    const m = raw.match(new RegExp(`^${key}=(.*)$`, "m"));
    return m ? m[1].trim().replace(/^"|"$/g, "") : undefined;
  } catch {
    return undefined;
  }
}

interface DestinationRow {
  slug: string;
  name: string;
  category: string | null;
  region: string | null;
  description: string | null;
}

async function fetchDestinations(): Promise<Map<string, DestinationRow>> {
  const url = readEnvValue("VITE_SUPABASE_URL");
  const key = readEnvValue("VITE_SUPABASE_ANON_KEY");
  if (!url || !key) return new Map();
  try {
    const res = await fetch(`${url}/functions/v1/get-listings?type=destinations`, {
      headers: { Authorization: `Bearer ${key}` },
    });
    if (!res.ok) return new Map();
    const json = (await res.json()) as { data?: DestinationRow[] };
    const rows: DestinationRow[] = json.data ?? [];
    return new Map(rows.map((r) => [r.slug, r]));
  } catch {
    return new Map();
  }
}

const CATEGORY_LINKS: Record<string, { label: string; href: string }> = {
  "castle": { label: "Castles of Romania", href: "/experiences/castles/" },
  "ski-resort": { label: "Ski resorts in Romania", href: "/experiences/ski/" },
  "beach": { label: "Black Sea beaches in Romania", href: "/experiences/beaches/" },
  "unesco": { label: "UNESCO sites in Romania", href: "/experiences/unesco/" },
};

function relatedLinks(links: { label: string; href: string }[]): string {
  if (links.length === 0) return "";
  return `<h2>Explore more of Romania</h2><ul>${links
    .map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`)
    .join("")}</ul>`;
}

function destinationContent(d: DestinationRow, all: Map<string, DestinationRow>): string {
  const paragraphs = (d.description ?? "")
    .split(/\n+/)
    .map((p: string) => p.trim())
    .filter(Boolean)
    .map((p: string) => `<p>${escapeHtml(p)}</p>`)
    .join("");
  const related = [...all.values()]
    .filter((o) => o.slug !== d.slug && o.region === d.region)
    .slice(0, 5)
    .map((o) => ({ label: o.name, href: `/destination/${o.slug}/` }));
  const links = [
    ...(d.category && CATEGORY_LINKS[d.category]
      ? [CATEGORY_LINKS[d.category]]
      : [{ label: "Explore Romania destinations", href: "/explore/" }]),
    { label: "Carpathian hiking routes", href: "/routes/" },
    { label: "Interactive map of Romania", href: "/map/" },
    ...related,
  ];
  return `<h1>${escapeHtml(d.name)}</h1>${paragraphs}${relatedLinks(links)}`;
}

const DIFFICULTY_LABEL: Record<string, string> = {
  easy: "Easy", moderate: "Moderate", hard: "Hard", expert: "Expert",
};

function routeContent(r: HikingRoute, all: HikingRoute[]): string {
  const description = r.description.en || r.short_desc.en || "";
  const paragraphs = description
    .split(/\n+/)
    .map((p: string) => p.trim())
    .filter(Boolean)
    .map((p: string) => `<p>${escapeHtml(p)}</p>`)
    .join("");
  const stats = `<h2>Trail facts</h2><ul>` +
    (r.distance_km != null ? `<li>Distance: ${r.distance_km} km</li>` : "") +
    (r.duration_h != null ? `<li>Duration: ${r.duration_h} hours</li>` : "") +
    `<li>Difficulty: ${DIFFICULTY_LABEL[r.difficulty] ?? r.difficulty}</li>` +
    (r.max_altitude_m != null ? `<li>Maximum altitude: ${r.max_altitude_m} m</li>` : "") +
    (r.start_point?.en ? `<li>Starting point: ${escapeHtml(r.start_point.en)}</li>` : "") +
    `</ul>`;
  const season = r.season?.en ? `<h2>Best season</h2><p>${escapeHtml(r.season.en)}</p>` : "";
  const safety = r.safety_info?.en ? `<h2>Safety information</h2><p>${escapeHtml(r.safety_info.en)}</p>` : "";
  const related = all
    .filter((o) => o.slug !== r.slug && o.region === r.region)
    .concat(all.filter((o) => o.slug !== r.slug && o.region !== r.region))
    .slice(0, 5)
    .map((o) => ({ label: o.name.en ?? "", href: `/route/${o.slug}/` }));
  const links = [
    { label: "All hiking & cycling routes in Romania", href: "/routes/" },
    { label: "Explore Romanian destinations", href: "/explore/" },
    ...related,
  ];
  return `<h1>${escapeHtml(r.name.en)}</h1>${paragraphs}${stats}${season}${safety}${relatedLinks(links)}`;
}

function generateHTML(template: string, meta: RouteMeta): string {
  let html = template;

  const replace = (pattern: RegExp, replacement: string) => {
    html = html.replace(pattern, replacement);
  };

  replace(/<title>.*?<\/title>/s, `<title>${escapeAttr(meta.title)}</title>`);
  replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escapeAttr(meta.description)}"`);
  replace(/<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${meta.robots}"`);
  replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${SITE_URL}${urlPath(meta.path)}"`);
  replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${escapeAttr(meta.title)}"`);
  replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${escapeAttr(meta.description)}"`);
  replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${SITE_URL}${urlPath(meta.path)}"`);
  replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${escapeAttr(meta.title)}"`);
  replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${escapeAttr(meta.description)}"`);

  const jsonLd = buildJsonLd(meta);
  const jsonLdTag = `<script type="application/ld+json" data-seo-jsonld="true">${jsonLd}</script>`;
  const existing = html.match(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/);
  if (existing) {
    replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/, jsonLdTag);
  } else {
    html = html.replace("</head>", `${jsonLdTag}\n  </head>`);
  }

  if (meta.content) {
    html = html.replace(/<div id="root"><\/div>/, `<div id="root">${meta.content}</div>`);
  }
  if (meta.path === "/") {
    html = html.replace(/<div id="root"><\/div>/, `<div id="root">${HOME_CONTENT}</div>`);
  }
  if (meta.path === "/blog") {
    html = html.replace(/<div id="root"><\/div>/, `<div id="root">${BLOG_LIST_CONTENT}</div>`);
  }
  if (meta.path === "/blog/things-to-do-in-brasov") {
    html = html.replace(/<div id="root"><\/div>/, `<div id="root">${BLOG_ARTICLE_CONTENT}</div>`);
    html = html.replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE_URL}/images/brasov-council-square.jpg"`);
  }

  return html;
}

export function prerenderPlugin(): Plugin {
  return {
    name: "prerender",
    apply: "build",
    async closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const templatePath = path.join(distDir, "index.html");

      if (!fs.existsSync(templatePath)) {
        console.warn("[prerender] dist/index.html not found, skipping");
        return;
      }

      const template = fs.readFileSync(templatePath, "utf-8");
      const allRoutes: RouteMeta[] = [...STATIC_ROUTES];

      for (const slug of DESTINATION_SLUGS) {
        const name = formatSlug(slug);
        allRoutes.push({
          path: `/destination/${slug}`,
          title: `${name} | Romania Travel Guide & Things to Do`,
          description: `Discover ${name} in Romania with travel information, things to do, attractions, practical details and nearby places to visit.`,
          robots: "index, follow",
        });
      }

      for (const slug of ROUTE_SLUGS) {
        const name = formatSlug(slug);
        allRoutes.push({
          path: `/route/${slug}`,
          title: `${name} | Hiking Route in Romania`,
          description: `Explore the ${name} hiking route in Romania with trail details, difficulty, distance, mountain scenery, safety information and directions.`,
          robots: "index, follow",
        });
      }

      const destinations = await fetchDestinations();
      for (const route of allRoutes) {
        if (route.path.startsWith("/destination/")) {
          const slug = route.path.split("/")[2];
          const row = destinations.get(slug);
          if (row) route.content = destinationContent(row, destinations);
        }
        if (route.path.startsWith("/route/")) {
          const slug = route.path.split("/")[2];
          const row = HIKING_ROUTES.find((r: HikingRoute) => r.slug === slug);
          if (row) route.content = routeContent(row, HIKING_ROUTES);
        }
      }

      let count = 0;
      for (const route of allRoutes) {
        const html = generateHTML(template, route);
        const filePath = path.join(distDir, route.path, "index.html");
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, html);
        count++;
      }

      console.log(`[prerender] Generated ${count} static HTML pages (${destinations.size} destinations fetched)`);
    },
  };
}
