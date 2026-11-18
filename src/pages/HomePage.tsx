import { useState, useEffect } from "react";
import { ArrowRight, Mountain, Sparkles, Star, Map, Calendar, ChevronRight, Globe, Users, MapPin } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { t } from "../lib/i18n";
import { tx } from "../lib/format";
import { REGIONS } from "../lib/regions";
import { useAllListings } from "../lib/hooks";

type Lang = "ro" | "en" | "de" | "fr";

const HERO_SLIDES: { img: string; title: Record<Lang, string>; subtitle: Record<Lang, string>; cta: Record<Lang, string>; route: { name: "routes" | "experiences"; tab?: string } }[] = [
  {
    img: "/images/carpathians.jpg",
    title: { ro: "Explorează Carpații", en: "Explore the Carpathians", de: "Entdecke die Karpaten", fr: "Explorez les Carpates" },
    subtitle: { ro: "Urcă pe vârfuri de 2.500m, creste sălbatice deasupra norilor și peisaje neatins de secole.", en: "Hike 2,500m peaks, wild ridges above the clouds, and landscapes untouched for centuries.", de: "Ersteige 2.500m Gipfel, wilde Grate über den Wolken und unberührte Landschaften.", fr: "Gravissez des sommets de 2 500m, des crêtes sauvages au-dessus des nuages et des paysages intacts." },
    cta: { ro: "Descoperă Munții", en: "Discover Mountains", de: "Berge entdecken", fr: "Découvrir les montagnes" },
    route: { name: "routes" },
  },
  {
    img: "/images/bran-castle.jpg",
    title: { ro: "Castele din Transilvania", en: "Castles of Transylvania", de: "Burgen Transsilvaniens", fr: "Châteaux de Transylvanie" },
    subtitle: { ro: "Bran, Peleș, Corvin — fortărețe regale care au definit o civilizație.", en: "Bran, Peleș, Corvin — royal fortresses that defined a civilization.", de: "Bran, Peleș, Corvin — königliche Festungen, die eine Zivilisation prägten.", fr: "Bran, Peleș, Corvin — forteresses royales qui ont défini une civilisation." },
    cta: { ro: "Descoperă Castele", en: "Discover Castles", de: "Burgen entdecken", fr: "Découvrir les châteaux" },
    route: { name: "experiences", tab: "castles" },
  },
  {
    img: "/images/danube-delta.jpg",
    title: { ro: "Delta Dunării", en: "The Danube Delta", de: "Donaudelta", fr: "Le delta du Danube" },
    subtitle: { ro: "Sit UNESCO — peste 300 de specii de păsări, canale prin păduri antice și natură neatinsă.", en: "A UNESCO World Heritage Site — 300+ bird species, ancient forest channels and pristine nature.", de: "UNESCO-Welterbe — über 300 Vogelarten, uralte Waldkanäle und unberührte Natur.", fr: "Site UNESCO — plus de 300 espèces d'oiseaux, canaux forestiers anciens et nature préservée." },
    cta: { ro: "Explorează Delta", en: "Explore Delta", de: "Delta entdecken", fr: "Explorer le delta" },
    route: { name: "experiences", tab: "unesco" },
  },
  {
    img: "/images/mamaia.jpg",
    title: { ro: "Riviera Mării Negre", en: "Black Sea Riviera", de: "Schwarzmeerriviera", fr: "Riviera de la mer Noire" },
    subtitle: { ro: "Plaje însorite la Mamaia, Vama Veche și stațiunile balneare din Eforie.", en: "Sun-kissed beaches at Mamaia, Vama Veche and the healing mineral resorts of Eforie.", de: "Sonnengeküsste Strände in Mamaia, Vama Veche und den Heilbädern von Eforie.", fr: "Plages ensoleillées à Mamaia, Vama Veche et les stations thermales d'Eforie." },
    cta: { ro: "Descoperă Plajele", en: "Discover Beaches", de: "Strände entdecken", fr: "Découvrir les plages" },
    route: { name: "experiences", tab: "beaches" },
  },
];

const FEATURES = [
  { icon: Sparkles, labelKey: "nav_itinerary", desc: { ro: "Planuri de călătorie personalizate", en: "Personalized day-by-day trip plans", de: "Personalisierte Reisepläne", fr: "Plans de voyage personnalisés" } as Record<Lang, string>, route: "itinerary" as const, color: "from-violet-500 to-purple-600" },
  { icon: Mountain, labelKey: "nav_routes", desc: { ro: "Drumeții, ciclism și schi", en: "Hiking, cycling & ski adventures", de: "Wandern, Radfahren & Ski", fr: "Randonnée, vélo et ski" } as Record<Lang, string>, route: "routes" as const, color: "from-emerald-500 to-teal-600" },
  { icon: Globe, labelKey: "unesco", desc: { ro: "Locuri din patrimoniul mondial", en: "World heritage wonders", de: "Welterbe-Wunder", fr: "Merveilles du patrimoine mondial" } as Record<Lang, string>, route: "experiences" as const, color: "from-amber-500 to-orange-600" },
  { icon: Map, labelKey: "nav_map", desc: { ro: "Toate cele 8 regiuni dintr-o privire", en: "All 8 regions at a glance", de: "Alle 8 Regionen im Überblick", fr: "Les 8 régions d'un coup d'œil" } as Record<Lang, string>, route: "map" as const, color: "from-blue-500 to-cyan-600" },
  { icon: Calendar, labelKey: "nav_events", desc: { ro: "Festivaluri și evenimente culturale", en: "Festivals and cultural happenings", de: "Festivals und kulturelle Events", fr: "Festivals et événements culturels" } as Record<Lang, string>, route: "events" as const, color: "from-rose-500 to-pink-600" },
  { icon: Star, labelKey: "nav_gastronomy", desc: { ro: "Bucătărie românească & vinuri autohtone", en: "Romanian cuisine & indigenous wines", de: "Rumänische Küche & einheimische Weine", fr: "Cuisine roumaine & vins indigènes" } as Record<Lang, string>, route: "gastronomy" as const, color: "from-stone-500 to-amber-700" },
];

const EDITORIAL_PICKS = [
  { title: "Via Transilvanica", subtitle: { ro: "Traseu de 800km prin inima României", en: "800km trail through the heart of Romania", de: "800km Wanderweg durch das Herz Rumäniens", fr: "800km de sentier au cœur de la Roumanie" } as Record<Lang, string>, category: { ro: "Drumeții", en: "Hiking", de: "Wandern", fr: "Randonnée" } as Record<Lang, string>, img: "/images/bicaz-gorge.jpg", rating: 4.9, route: { name: "routes" as const }, badge: "Editor's Pick", badgeColor: "bg-amber-400 text-amber-900" },
  { title: "Bisericile Pictate din Bucovina", subtitle: { ro: "Patrimoniu UNESCO · din 1993", en: "UNESCO World Heritage · since 1993", de: "UNESCO-Welterbe · seit 1993", fr: "Patrimoine UNESCO · depuis 1993" } as Record<Lang, string>, category: { ro: "Patrimoniu", en: "Heritage", de: "Kulturerbe", fr: "Patrimoine" } as Record<Lang, string>, img: "/images/voronet.jpg", rating: 4.8, route: { name: "experiences" as const, tab: "unesco" }, badge: "UNESCO", badgeColor: "bg-blue-500 text-white" },
  { title: "Predeal & Poiana Brașov", subtitle: { ro: "Stațiuni de schi · Munții Bucegi & Postăvaru", en: "Ski Resorts · Bucegi & Postavaru Mountains", de: "Skigebiete · Bucegi & Postavaru Berge", fr: "Stations de ski · monts Bucegi & Postavaru" } as Record<Lang, string>, category: { ro: "Sporturi de iarnă", en: "Winter Sports", de: "Wintersport", fr: "Sports d'hiver" } as Record<Lang, string>, img: "/images/predeal-ski.jpg", rating: 4.7, route: { name: "experiences" as const, tab: "ski" }, badge: "Top Resort", badgeColor: "bg-sky-500 text-white" },
  { title: "Delta Dunării", subtitle: { ro: "UNESCO · 300+ specii de păsări · a doua ca mărime din Europa", en: "UNESCO · 300+ bird species · Europe's second-largest delta", de: "UNESCO · 300+ Vogelarten · zweitgrößtes Delta Europas", fr: "UNESCO · 300+ espèces d'oiseaux · deuxième delta d'Europe" } as Record<Lang, string>, category: { ro: "Natură", en: "Nature", de: "Natur", fr: "Nature" } as Record<Lang, string>, img: "/images/danube-delta.jpg", rating: 5.0, route: { name: "destination" as const, slug: "danube-delta" }, badge: "Must Visit", badgeColor: "bg-emerald-500 text-white" },
];

const PRAHOVA_CARDS = [
  { slug: "barajul-paltinu", name: "Barajul Paltinu", img: "/paltinu-dam-aerial.jpg", tag: { ro: "Lac de munte", en: "Mountain Lake", de: "Bergsee", fr: "Lac de montagne" } as Record<Lang, string>, desc: { ro: "Baraj în arc de 108m pe râul Doftana, formând un lac cristalin înconjurat de versanți împăduriți. Perfect pentru drumeții, pescuit și picnicuri.", en: "A 108m arch dam on the Doftana River, forming a crystal-clear mountain lake surrounded by steep forested slopes. Perfect for hiking, fishing, and quiet picnics.", de: "Ein 108m hoher Bogenstaudamm am Fluss Doftana, der einen kristallklaren Bergsee zwischen bewaldeten Hängen bildet. Perfekt für Wandern, Angeln und Picknick.", fr: "Un barrage voûte de 108m sur la rivière Doftana, formant un lac cristallin entouré de pentes boisées. Parfait pour la randonnée, la pêche et les pique-niques." } as Record<Lang, string>, location: "Prahova, Muntenia", rating: "4.6" },
  { slug: "valea-doftanei", name: "Valea Doftanei", img: "/valea-doftanei.webp", tag: { ro: "Vale sălbatică", en: "Wild Valley", de: "Wildes Tal", fr: "Vallée sauvage" } as Record<Lang, string>, desc: { ro: "Vale muntoasă neatinsă cu ape cristaline, cascade și păduri dese. Habitat pentru cerbi, urși și acvile — ideală pentru drumeții și observarea faunei.", en: "A pristine mountain valley with crystal-clear waters, cascading streams, and dense forests. Home to deer, bears, and golden eagles — ideal for hiking and wildlife watching.", de: "Ein unberührtes Bergtal mit kristallklaren Gewässern, Wasserfällen und dichten Wäldern. Lebensraum für Hirsche, Bären und Steinadler.", fr: "Une vallée montagneuse intacte aux eaux cristallines, cascades et forêts denses. Habitat pour les cerfs, ours et aigles royaux." } as Record<Lang, string>, location: "Prahova, Muntenia", rating: "4.7" },
];

const HOME_TEXT = {
  hero_badge: { ro: "Ghid de Turism & Călătorie în România", en: "Romania Tourism & Travel Guide", de: "Rumänien Tourismus & Reiseführer", fr: "Guide touristique de Roumanie" } as Record<Lang, string>,
  hero_title: { ro: "Descoperă România", en: "Discover Romania", de: "Entdecke Rumänien", fr: "Découvrez la Roumanie" } as Record<Lang, string>,
  plan_trip: { ro: "Planifică-mi călătoria", en: "Plan My Trip", de: "Meine Reise planen", fr: "Planifier mon voyage" } as Record<Lang, string>,
  explore_category: { ro: "Explorează pe categorii", en: "Explore by Category", de: "Nach Kategorie entdecken", fr: "Explorer par catégorie" } as Record<Lang, string>,
  everything_ro: { ro: "Totul despre România", en: "Everything Romania", de: "Alles über Rumänien", fr: "Tout sur la Roumanie" } as Record<Lang, string>,
  see_all: { ro: "Vezi tot", en: "See all", de: "Alle ansehen", fr: "Tout voir" } as Record<Lang, string>,
  curated: { ro: "Selectate pentru tine", en: "Curated for You", de: "Für dich kuratiert", fr: "Sélection pour vous" } as Record<Lang, string>,
  highlights: { ro: "Recomandările editorului", en: "Editor's Highlights", de: "Empfehlungen der Redaktion", fr: "Coups de cœur de la rédaction" } as Record<Lang, string>,
  hidden_gems: { ro: "Bijuterii ascunse", en: "Hidden Gems", de: "Verborgene Juwelen", fr: "Joyaux cachés" } as Record<Lang, string>,
  discover_prahova: { ro: "Descoperă Prahova", en: "Discover Prahova", de: "Entdecke Prahova", fr: "Découvrir Prahova" } as Record<Lang, string>,
  prahova_sub: { ro: "Dincolo de aglomerata Vale a Prahovei, două destinații nealterate te așteaptă — un baraj de munte și o vale sălbatică.", en: "Beyond the busy Prahova Valley, two pristine destinations await — a mountain dam and a wild river valley.", de: "Jenseits des belebten Prahova-Tals warten zwei unberührte Ziele — ein Staudamm und ein wildes Flusstal.", fr: "Au-delà de la vallée animée de Prahova, deux destinations intactes vous attendent — un barrage de montagne et une vallée sauvage." } as Record<Lang, string>,
  ai_title: { ro: "Călătoria ta perfectă în România, generată în câteva secunde", en: "Your Perfect Romania Trip, Generated in Seconds", de: "Deine perfekte Rumänienreise, in Sekunden generiert", fr: "Votre voyage parfait en Roumanie, généré en quelques secondes" } as Record<Lang, string>,
  ai_desc: { ro: "Spune-ne interesele tale — munți, castele, vin, cultură — și câte zile ai. AI-ul nostru îți creează un itinerariu personalizat.", en: "Tell us your interests — mountains, castles, wine, culture — and how many days you have. Our AI crafts a personalized itinerary just for you.", de: "Sag uns deine Interessen — Berge, Burgen, Wein, Kultur — und wie viele Tage du hast. Unsere KI erstellt eine personalisierte Reiseroute.", fr: "Dites-nous vos centres d'intérêt — montagnes, châteaux, vin, culture — et combien de jours vous avez. Notre IA crée un itinéraire personnalisé." } as Record<Lang, string>,
  ai_generate: { ro: "Generează itinerariu", en: "Generate My Itinerary", de: "Reiseroute erstellen", fr: "Générer l'itinéraire" } as Record<Lang, string>,
  sample_5day: { ro: "Exemplu itinerariu 5 zile", en: "Sample 5-Day Itinerary", de: "Beispiel 5-Tage-Reise", fr: "Exemple d'itinéraire 5 jours" } as Record<Lang, string>,
  regions_label: { ro: "Geografie", en: "Geography", de: "Geografie", fr: "Géographie" } as Record<Lang, string>,
  regions_title: { ro: "8 Regiuni Istorice", en: "8 Historic Regions", de: "8 Historische Regionen", fr: "8 Régions historiques" } as Record<Lang, string>,
  regions_desc: { ro: "Fiecare regiune spune o poveste diferită — din Transilvania medievală până la mistica Delta a Dunării.", en: "Each region tells a different story — from medieval Transylvania to the mystical Danube Delta.", de: "Jede Region erzählt eine andere Geschichte — vom mittelalterlichen Transsilvanien bis zum mystischen Donaudelta.", fr: "Chaque région raconte une histoire différente — de la Transylvanie médiévale au mystique delta du Danube." } as Record<Lang, string>,
  start_exploring: { ro: "Începe să explorezi", en: "Start Exploring", de: "Loslegen", fr: "Commencez à explorer" } as Record<Lang, string>,
  cta_title: { ro: "România te așteaptă.", en: "Romania is waiting for you.", de: "Rumänien wartet auf dich.", fr: "La Roumanie vous attend." } as Record<Lang, string>,
  cta_desc: { ro: "De la vârfurile Carpaților până la țărmul Mării Negre, fiecare călătorie spune o poveste nouă.", en: "From the Carpathian peaks to the Black Sea coast, every journey tells a new story.", de: "Von den Karpatengipfeln bis zur Schwarzmeerküste erzählt jede Reise eine neue Geschichte.", fr: "Des sommets des Carpates à la côte de la mer Noire, chaque voyage raconte une nouvelle histoire." } as Record<Lang, string>,
  explore_map: { ro: "Explorează harta", en: "Explore Map", de: "Karte entdecken", fr: "Explorer la carte" } as Record<Lang, string>,
  destinations: { ro: "Destinații", en: "Destinations", de: "Ziele", fr: "Destinations" } as Record<Lang, string>,
  historic_regions: { ro: "Regiuni istorice", en: "Historic Regions", de: "Historische Regionen", fr: "Régions historiques" } as Record<Lang, string>,
  unesco_sites: { ro: "Situri UNESCO", en: "UNESCO Sites", de: "UNESCO-Stätten", fr: "Sites UNESCO" } as Record<Lang, string>,
  hiking_trails: { ro: "Trasee de drumeție", en: "Hiking Trails", de: "Wanderwege", fr: "Sentiers de randonnée" } as Record<Lang, string>,
  ski_resorts: { ro: "Stațiuni de schi", en: "Ski Resorts", de: "Skigebiete", fr: "Stations de ski" } as Record<Lang, string>,
  explore_label: { ro: "Explorează", en: "Explore", de: "Entdecken", fr: "Explorer" } as Record<Lang, string>,
};

const SAMPLE_ITINERARY: Record<Lang, string[]> = {
  ro: ["Ziua 1 — Sosire în București", "Ziua 2 — Transilvania & Castelul Bran", "Ziua 3 — Orașul Vechi Brașov & Poiana Brașov", "Ziua 4 — Castelul Peleș & Sinaia", "Ziua 5 — Întoarcere prin Munții Bucegi"],
  en: ["Day 1 — Arrive in Bucharest", "Day 2 — Transylvania & Bran Castle", "Day 3 — Brasov Old Town & Poiana Brasov", "Day 4 — Peles Castle & Sinaia", "Day 5 — Return via Bucegi Mountains"],
  de: ["Tag 1 — Ankunft in Bukarest", "Tag 2 — Transsilvanien & Burg Bran", "Tag 3 — Altstadt Brașov & Poiana Brașov", "Tag 4 — Schloss Peleș & Sinaia", "Tag 5 — Rückfahrt über Bucegi-Gebirge"],
  fr: ["Jour 1 — Arrivée à Bucarest", "Jour 2 — Transylvanie & Château de Bran", "Jour 3 — Vieille ville de Brașov & Poiana Brașov", "Jour 4 — Château de Peleș & Sinaia", "Jour 5 — Retour par les monts Bucegi"],
};

function StatBadge({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="display text-3xl font-bold text-white sm:text-4xl">{n}</span>
      <span className="mt-1 text-sm text-white/60">{label}</span>
    </div>
  );
}

export function HomePage() {
  const { lang } = useApp();
  const L = (txt: Record<Lang, string>) => txt[lang] || txt.en;
  const [all] = useAllListings();
  const totalListings = all ? Object.values(all).reduce((s: number, a: any[]) => s + a.length, 0) : 0;

  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(id);
  }, []);

  const current = HERO_SLIDES[slide];

  return (
    <div className="min-h-screen bg-white">
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
        {HERO_SLIDES.map((s, i) => (
          <div key={i} className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: i === slide ? 1 : 0 }}>
            <img src={s.img} alt={`${L(s.title)} in Romania`} className="h-full w-full object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end pb-16 px-6 sm:px-10 lg:px-16 max-w-screen-xl mx-auto">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              {L(HOME_TEXT.hero_badge)}
            </div>
            <h1 className="display text-5xl font-bold leading-tight text-white tracking-tight sm:text-6xl lg:text-7xl">
              {L(HOME_TEXT.hero_title)}
            </h1>
            <h2 className="display text-2xl font-bold leading-tight text-white/90 tracking-tight sm:text-3xl lg:text-4xl mt-3">
              {L(current.title)}
            </h2>
            <p className="mt-4 max-w-lg text-base text-white/80 sm:text-lg">{L(current.subtitle)}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={current.route}
                className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-xl hover:bg-slate-50 transition-all hover:shadow-2xl hover:-translate-y-0.5"
              >
                {L(current.cta)}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to={{ name: "itinerary" }}
                className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
              >
                <Sparkles className="h-4 w-4 text-amber-300" />
                {L(HOME_TEXT.plan_trip)}
              </Link>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-1.5">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} className={`transition-all rounded-full ${i === slide ? "w-7 h-2 bg-white" : "w-2 h-2 bg-white/40 hover:bg-white/60"}`} />
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-black/30 backdrop-blur-md">
          <div className="mx-auto max-w-screen-xl px-6 sm:px-10 lg:px-16">
            <div className="flex items-center gap-8 py-4 overflow-x-auto no-scrollbar">
              <StatBadge n={totalListings > 0 ? `${totalListings}+` : "500+"} label={L(HOME_TEXT.destinations)} />
              <div className="h-8 w-px bg-white/20 shrink-0" />
              <StatBadge n="8" label={L(HOME_TEXT.historic_regions)} />
              <div className="h-8 w-px bg-white/20 shrink-0" />
              <StatBadge n="9" label={L(HOME_TEXT.unesco_sites)} />
              <div className="h-8 w-px bg-white/20 shrink-0" />
              <StatBadge n="160+" label={L(HOME_TEXT.hiking_trails)} />
              <div className="h-8 w-px bg-white/20 shrink-0 hidden sm:block" />
              <StatBadge n="4" label={L(HOME_TEXT.ski_resorts)} />
            </div>
          </div>
        </div>
      </section>

      {/* ── DISCOVER FEATURES ── */}
      <section className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">{L(HOME_TEXT.everything_ro)}</p>
            <h2 className="display text-3xl font-bold text-slate-900 tracking-tight sm:text-4xl">{L(HOME_TEXT.explore_category)}</h2>
          </div>
          <Link to={{ name: "explore" }} className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">
            {L(HOME_TEXT.see_all)} <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURES.map(({ icon: Icon, labelKey, desc, route, color }) => (
            <Link
              key={labelKey}
              to={{ name: route }}
              className="group relative overflow-hidden rounded-2xl p-5 text-left transition-all hover:-translate-y-1 hover:shadow-lg"
              style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-90 group-hover:opacity-100 transition-opacity`} />
              <div className="relative z-10">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm font-semibold text-white">{t(labelKey as any, lang)}</p>
                <p className="mt-0.5 text-xs text-white/75 hidden sm:block">{L(desc)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── EDITORIAL PICKS ── */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-600 mb-2">{L(HOME_TEXT.curated)}</p>
            <h2 className="display text-3xl font-bold text-slate-900 tracking-tight sm:text-4xl">{L(HOME_TEXT.highlights)}</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EDITORIAL_PICKS.map((pick, i) => (
              <Link
                key={pick.title}
                to={pick.route}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 text-left"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={pick.img} alt={pick.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${pick.badgeColor}`}>{pick.badge}</span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">{L(pick.category)}</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-slate-900 leading-tight group-hover:text-blue-700 transition-colors">{pick.title}</h3>
                      <p className="mt-1 text-xs text-slate-500">{L(pick.subtitle)}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-semibold text-slate-700">{pick.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISCOVER PRAHOVA ── */}
      <section className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">{L(HOME_TEXT.hidden_gems)}</p>
          <h2 className="display text-3xl font-bold text-slate-900 tracking-tight sm:text-4xl">{L(HOME_TEXT.discover_prahova)}</h2>
          <p className="mt-2 text-slate-500 max-w-xl">{L(HOME_TEXT.prahova_sub)}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {PRAHOVA_CARDS.map((d) => (
            <Link
              key={d.slug}
              to={{ name: "destination", slug: d.slug }}
              className="group relative overflow-hidden rounded-3xl text-left shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img src={d.img} alt={d.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-emerald-600/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{L(d.tag)}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-3.5 w-3.5 text-white/70" />
                    <span className="text-xs text-white/70">{d.location}</span>
                  </div>
                  <h3 className="display text-2xl font-bold text-white tracking-tight">{d.name}</h3>
                  <p className="mt-2 text-sm text-white/80 line-clamp-2 leading-relaxed">{L(d.desc)}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-semibold text-white">{d.rating}</span>
                    </div>
                    <span className="ml-auto flex items-center gap-1 text-xs font-semibold text-emerald-300 group-hover:text-emerald-200">
                      {L(HOME_TEXT.explore_label)} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── AI ITINERARY PROMO ── */}
      <section className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute inset-0">
            <img src="/images/carpathians.jpg" alt="" className="h-full w-full object-cover opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-blue-950/60" />
          </div>
          <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 mb-5">
                <Sparkles className="h-3.5 w-3.5" /> Powered by AI
              </div>
              <h2 className="display text-3xl font-bold text-white tracking-tight sm:text-4xl">
                {L(HOME_TEXT.ai_title)}
              </h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                {L(HOME_TEXT.ai_desc)}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={{ name: "itinerary" }}
                  className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-all"
                >
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  {L(HOME_TEXT.ai_generate)}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="rounded-2xl bg-white/10 backdrop-blur-md p-5 border border-white/10">
                <p className="text-xs font-semibold text-blue-300 uppercase tracking-wide mb-3">{L(HOME_TEXT.sample_5day)}</p>
                {SAMPLE_ITINERARY[lang].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b border-white/10 last:border-0">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/30 text-xs font-bold text-blue-300">{i + 1}</span>
                    <span className="text-sm text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8 REGIONS ── */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">{L(HOME_TEXT.regions_label)}</p>
            <h2 className="display text-3xl font-bold text-slate-900 tracking-tight sm:text-4xl">{L(HOME_TEXT.regions_title)}</h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">{L(HOME_TEXT.regions_desc)}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REGIONS.map((r, i) => (
              <Link
                key={r.key}
                to={{ name: "map" }}
                className="group relative overflow-hidden rounded-2xl p-5 text-left shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5"
                style={{ background: `linear-gradient(135deg, ${r.colorDark}, ${r.color})`, animationDelay: `${i * 0.05}s` }}
              >
                <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full opacity-15 group-hover:opacity-30 transition-opacity" style={{ background: "white" }} />
                <h3 className="display text-base font-bold text-white">{tx(r.name, lang)}</h3>
                <p className="mt-1 text-xs text-white/70">{tx(r.capital, lang)}</p>
                <p className="mt-2 text-xs text-white/60 line-clamp-2 leading-relaxed">{tx(r.blurb, lang)}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white/90">
                  {L(HOME_TEXT.explore_label)} <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL / AWARDS ── */}
      <section className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: Globe, title: { ro: "9 Situri UNESCO", en: "9 UNESCO Sites", de: "9 UNESCO-Stätten", fr: "9 Sites UNESCO" } as Record<Lang, string>, desc: { ro: "Locuri din patrimoniul mondial peisaje și culturi diverse", en: "World Heritage sites across diverse landscapes and cultures", de: "Welterbe-Stätten in vielfältigen Landschaften und Kulturen", fr: "Sites du patrimoine mondial dans des paysages et cultures divers" } as Record<Lang, string>, year: { ro: "Patrimoniu", en: "Heritage", de: "Kulturerbe", fr: "Patrimoine" } as Record<Lang, string> },
            { icon: Mountain, title: { ro: "Munții Carpați", en: "Carpathian Mountains", de: "Karpaten", fr: "Monts Carpates" } as Record<Lang, string>, desc: { ro: "Cel mai mare lanț muntos din România, acoperind 40% din țară", en: "The largest mountain range in Romania, spanning 40% of the country", de: "Das größte Gebirge Rumäniens, 40% des Landes bedeckend", fr: "La plus grande chaîne de montagnes de Roumanie, couvrant 40% du pays" } as Record<Lang, string>, year: { ro: "Geografie", en: "Geography", de: "Geografie", fr: "Géographie" } as Record<Lang, string> },
            { icon: Users, title: { ro: "Turism în creștere", en: "Growing Tourism", de: "Wachsender Tourismus", fr: "Tourisme en croissance" } as Record<Lang, string>, desc: { ro: "România primește tot mai mulți vizitatori internaționali în fiecare an", en: "Romania welcomes more international visitors each year", de: "Rumänien begrüßt jedes Jahr mehr internationale Besucher", fr: "La Roumanie accueille chaque année plus de visiteurs internationaux" } as Record<Lang, string>, year: { ro: "Tendință", en: "Trend", de: "Trend", fr: "Tendance" } as Record<Lang, string> },
          ].map(({ icon: Icon, title, desc, year }) => (
            <div key={L(title)} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50">
                <Icon className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-600">{L(year)}</p>
                <h3 className="font-semibold text-slate-900">{L(title)}</h3>
                <p className="mt-1 text-xs text-slate-500">{L(desc)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA FOOTER STRIP ── */}
      <section className="bg-slate-900 py-14 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-400 mb-4">{L(HOME_TEXT.start_exploring)}</p>
        <h2 className="display text-3xl font-bold text-white sm:text-4xl tracking-tight">
          {L(HOME_TEXT.cta_title)}
        </h2>
        <p className="mt-3 text-slate-400 max-w-xl mx-auto">{L(HOME_TEXT.cta_desc)}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to={{ name: "itinerary" }}
            className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-all">
            <Sparkles className="h-4 w-4 text-blue-600" /> {L(HOME_TEXT.plan_trip)}
          </Link>
          <Link to={{ name: "map" }}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-all">
            <Map className="h-4 w-4" /> {L(HOME_TEXT.explore_map)}
          </Link>
        </div>
      </section>
    </div>
  );
}
