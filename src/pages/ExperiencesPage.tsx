import { useState } from "react";
import { Castle, Waves, Mountain, Globe, AlertCircle } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { useDestinationsByCategory } from "../lib/hooks";
import { DestinationCard } from "../components/Cards";
import { InternalLinks } from "../components/InternalLinks";
import type { Lang } from "../lib/types";

type Tab = "castles" | "ski" | "beaches" | "unesco";

const TAB_LABELS: Record<Tab, Record<Lang, string>> = {
  castles: { ro: "Castele", en: "Castles", de: "Burgen", fr: "Châteaux" },
  ski: { ro: "Stațiuni de schi", en: "Ski Resorts", de: "Skigebiete", fr: "Stations de ski" },
  beaches: { ro: "Plaje", en: "Beaches", de: "Strände", fr: "Plages" },
  unesco: { ro: "UNESCO", en: "UNESCO", de: "UNESCO", fr: "UNESCO" },
};

const TAB_CONFIG = [
  { key: "castles" as Tab, icon: Castle,   category: "castle",     color: "from-stone-800 to-amber-900" },
  { key: "ski"     as Tab, icon: Mountain, category: "ski-resort", color: "from-blue-900 to-slate-800" },
  { key: "beaches" as Tab, icon: Waves,    category: "beach",      color: "from-cyan-800 to-blue-900" },
  { key: "unesco"  as Tab, icon: Globe,    category: "unesco",     color: "from-emerald-900 to-teal-800" },
];

const TAB_IMAGES: Record<Tab, string> = {
  castles: "/images/peles-castle.jpg",
  ski:     "/images/predeal-ski.jpg",
  beaches: "/images/mamaia.jpg",
  unesco:  "/images/voronet.jpg",
};

const PAGE_TEXT = {
  title: { ro: "Experiențe de călătorie în România", en: "Romania Travel Experiences", de: "Rumänien Reiseerlebnisse", fr: "Expériences de voyage en Roumanie" } as Record<Lang, string>,
  subtitle: { ro: "Explorează cele mai emblematice destinații din România — castele transilvane, stațiuni de schi din Carpați, plaje la Marea Neagră și situri UNESCO.", en: "Explore Romania's most iconic destinations — Transylvanian castles, Carpathian ski resorts, Black Sea beaches and UNESCO World Heritage sites.", de: "Entdecke Rumäniens ikonischste Ziele — transsilvanische Burgen, Karpaten-Skigebiete, Schwarzmeestrände und UNESCO-Welterbe.", fr: "Explorez les destinations les plus emblématiques de Roumanie — châteaux de Transylvanie, stations de ski des Carpates, plages de la mer Noire et sites UNESCO." } as Record<Lang, string>,
  empty: { ro: "Nicio destinație găsită pentru această categorie.", en: "No destinations found for this category yet.", de: "Keine Ziele für diese Kategorie gefunden.", fr: "Aucune destination trouvée pour cette catégorie." } as Record<Lang, string>,
  continue: { ro: "Continuă să explorezi România", en: "Continue exploring Romania", de: "Weiter Rumänien entdecken", fr: "Continuez à explorer la Roumanie" } as Record<Lang, string>,
};

function TabContent({ category }: { category: string }) {
  const { lang } = useApp();
  const L = (txt: Record<Lang, string>) => txt[lang] || txt.en;
  const [data, loading, error] = useDestinationsByCategory(category);

  if (loading) return <LoadingGrid />;

  if (error) return (
    <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <AlertCircle className="h-4 w-4 shrink-0" />
      {error}
    </div>
  );

  if (!data || data.length === 0) return (
    <div className="py-20 text-center text-slate-500">{L(PAGE_TEXT.empty)}</div>
  );

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {data.map((d, i) => (
        <div key={d.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 0.05}s` }}>
          <DestinationCard d={d} />
        </div>
      ))}
    </div>
  );
}

export function ExperiencesPage({ tab: initialTab }: { tab?: string }) {
  const { lang } = useApp();
  const L = (txt: Record<Lang, string>) => txt[lang] || txt.en;
  const validTabs: Tab[] = ["castles", "ski", "beaches", "unesco"];
  const initial = validTabs.includes(initialTab as Tab) ? (initialTab as Tab) : "castles";
  const [tab, setTab] = useState<Tab>(initial);
  const activeTab = TAB_CONFIG.find(t => t.key === tab)!;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className={`relative overflow-hidden pt-16 bg-gradient-to-br ${activeTab.color}`}>
        <div className="absolute inset-0 opacity-10">
          <img src={TAB_IMAGES[tab]} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 mb-4">
            <activeTab.icon className="h-3.5 w-3.5" /> Romania Tourism
          </div>
          <h1 className="display text-4xl font-semibold text-white tracking-tight sm:text-5xl">{L(PAGE_TEXT.title)}</h1>
          <p className="mt-3 text-lg text-white/75 max-w-xl">{L(PAGE_TEXT.subtitle)}</p>

          <div className="mt-8 inline-flex rounded-2xl bg-white/10 backdrop-blur p-1 gap-1 flex-wrap">
            {TAB_CONFIG.map(({ key, icon: Icon }) => (
              <Link
                key={key}
                to={{ name: "experiences", tab: key }}
                onClick={() => setTab(key)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  tab === key ? "bg-white text-slate-900 shadow" : "text-white/80 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" /> {L(TAB_LABELS[key])}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="sr-only">{L(PAGE_TEXT.title)}</h2>
        {TAB_CONFIG.map(({ key, category }) => (
          tab === key && <TabContent key={key} category={category} />
        ))}
        <InternalLinks heading={L(PAGE_TEXT.continue)} />
      </div>
    </div>
  );
}

function LoadingGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="aspect-[4/3] rounded-2xl bg-slate-200 animate-pulse" style={{ animationDelay: `${i * 0.06}s` }} />
      ))}
    </div>
  );
}
