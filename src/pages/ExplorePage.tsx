import { useMemo, useState } from "react";
import { Search, Castle, Mountain, Waves, Globe, TreePine, Aperture, CloudRain, Building2, Droplets, Church, AlertCircle, Map } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { t } from "../lib/i18n";
import { useDestinations } from "../lib/hooks";
import { DestinationCard } from "../components/Cards";
import { InternalLinks } from "../components/InternalLinks";
import type { Lang } from "../lib/types";

interface Cat {
  key: string;
  label: Record<Lang, string>;
  icon: React.FC<{ className?: string }>;
}

const CATEGORIES: Cat[] = [
  { key: "castle",        label: { ro: "Castele", en: "Castles", de: "Burgen", fr: "Châteaux" },           icon: Castle },
  { key: "ski-resort",    label: { ro: "Schi", en: "Ski Resorts", de: "Skigebiete", fr: "Stations de ski" }, icon: Mountain },
  { key: "beach",         label: { ro: "Plaje", en: "Beaches", de: "Strände", fr: "Plages" },               icon: Waves },
  { key: "unesco",        label: { ro: "UNESCO", en: "UNESCO", de: "UNESCO", fr: "UNESCO" },                icon: Globe },
  { key: "mountain",      label: { ro: "Munți", en: "Mountains", de: "Berge", fr: "Montagnes" },            icon: Mountain },
  { key: "city",          label: { ro: "Orașe", en: "Cities", de: "Städte", fr: "Villes" },                 icon: Building2 },
  { key: "danube-delta",  label: { ro: "Delta Dunării", en: "Danube Delta", de: "Donaudelta", fr: "Delta du Danube" }, icon: Droplets },
  { key: "monastery",     label: { ro: "Mănăstiri", en: "Monasteries", de: "Klöster", fr: "Monastères" },   icon: Church },
  { key: "national-park", label: { ro: "Parcuri naționale", en: "National Parks", de: "Nationalparks", fr: "Parcs nationaux" }, icon: TreePine },
  { key: "cave",          label: { ro: "Peșteri", en: "Caves", de: "Höhlen", fr: "Grottes" },               icon: Aperture },
  { key: "waterfall",     label: { ro: "Cascade", en: "Waterfalls", de: "Wasserfälle", fr: "Cascades" },    icon: CloudRain },
];

const EXPLORE_TEXT = {
  title: { ro: "Explorează destinațiile din România", en: "Explore Romania Destinations", de: "Rumänien Ziele entdecken", fr: "Explorer les destinations de Roumanie" } as Record<Lang, string>,
  subtitle: { ro: "Răsfoiește destinații autentice românești din fiecare regiune — de la castele transilvane și stațiuni de schi din Carpați până la plaje la Marea Neagră, situri UNESCO și parcuri naționale.", en: "Browse authentic Romanian destinations across every region — from Transylvanian castles and Carpathian ski resorts to Black Sea beaches, UNESCO World Heritage sites and national parks.", de: "Stöbere durch authentische rumänische Ziele in jeder Region — von transsilvanischen Burgen und Karpaten-Skigebieten bis zu Schwarzmeestränden, UNESCO-Welterbe und Nationalparks.", fr: "Parcourez des destinations roumaines authentiques dans chaque région — des châteaux de Transylvanie et stations de ski des Carpates aux plages de la mer Noire, sites UNESCO et parcs nationaux." } as Record<Lang, string>,
  search_placeholder: { ro: "Caută după nume, regiune sau județ…", en: "Search by name, region, or county…", de: "Suche nach Name, Region oder Bezirk…", fr: "Rechercher par nom, région ou comté…" } as Record<Lang, string>,
  clear: { ro: "Șterge", en: "Clear", de: "Löschen", fr: "Effacer" } as Record<Lang, string>,
  all: { ro: "Toate", en: "All", de: "Alle", fr: "Tous" } as Record<Lang, string>,
  try_different: { ro: "Încearcă alt termen de căutare sau filtru.", en: "Try a different search term or category filter.", de: "Probiere einen anderen Suchbegriff oder Filter.", fr: "Essayez un autre terme de recherche ou filtre." } as Record<Lang, string>,
  clear_filters: { ro: "Șterge filtrele", en: "Clear filters", de: "Filter löschen", fr: "Effacer les filtres" } as Record<Lang, string>,
  continue: { ro: "Continuă să explorezi România", en: "Continue exploring Romania", de: "Weiter Rumänien entdecken", fr: "Continuez à explorer la Roumanie" } as Record<Lang, string>,
};

export function ExplorePage() {
  const { lang } = useApp();
  const L = (txt: Record<Lang, string>) => txt[lang] || txt.en;
  const [data, loading, error] = useDestinations();
  const [activeCat, setActiveCat] = useState<string | undefined>(undefined);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!data) return null;
    let list = data;
    if (activeCat) list = list.filter(d => d.category === activeCat);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      (d.county ?? "").toLowerCase().includes(q) ||
      (d.description ?? "").toLowerCase().includes(q)
    );
    return list;
  }, [data, activeCat, query]);

  const counts = useMemo(() => {
    if (!data) return {} as Record<string, number>;
    return data.reduce<Record<string, number>>((acc, d) => {
      acc[d.category] = (acc[d.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [data]);

  const activeCatLabel = activeCat ? CATEGORIES.find(c => c.key === activeCat) : undefined;

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 mb-4">
            <Globe className="h-3.5 w-3.5" /> Romania Tourism
          </div>
          <h1 className="display text-4xl font-bold text-white sm:text-5xl tracking-tight mb-2">{L(EXPLORE_TEXT.title)}</h1>
          <p className="text-slate-300 text-base mb-8 max-w-xl">{L(EXPLORE_TEXT.subtitle)}</p>
          <div className="flex max-w-2xl items-center gap-2 rounded-2xl bg-white p-2 shadow-xl">
            <Search className="ml-2 h-5 w-5 shrink-0 text-slate-400" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder={L(EXPLORE_TEXT.search_placeholder)} className="w-full bg-transparent py-2 text-sm text-slate-900 placeholder-slate-400 outline-none" />
            {query && (
              <button onClick={() => setQuery("")} className="mr-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-200 transition-colors">{L(EXPLORE_TEXT.clear)}</button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <button onClick={() => setActiveCat(undefined)} className={`rounded-full px-4 py-2 text-sm font-medium transition-all border ${!activeCat ? "bg-slate-900 text-white border-slate-900" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
            {L(EXPLORE_TEXT.all)}{data ? <span className="ml-1.5 text-xs opacity-70">({data.length})</span> : null}
          </button>
          {CATEGORIES.map(c => {
            const Icon = c.icon;
            const active = activeCat === c.key;
            const count = counts[c.key] ?? 0;
            if (count === 0 && !active) return null;
            return (
              <button key={c.key} onClick={() => setActiveCat(active ? undefined : c.key)} className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all ${active ? "bg-slate-900 text-white border-slate-900" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
                <Icon className="h-3.5 w-3.5" />
                {L(c.label)}
                <span className="text-xs opacity-60">({count})</span>
              </button>
            );
          })}
          <Link to={{ name: "map" }} className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
            <Map className="h-3.5 w-3.5" /> {t("nav_map", lang)}
          </Link>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        {!loading && filtered && filtered.length > 0 && (
          <p className="mb-5 text-sm text-slate-500">
            {filtered.length} {lang === "ro" ? "destinații" : lang === "de" ? "Ziele" : lang === "fr" ? "destinations" : "destinations"}
            {activeCatLabel ? ` · ${L(activeCatLabel.label)}` : ""}
            {query ? ` — "${query}"` : ""}
          </p>
        )}

        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl bg-slate-200 animate-pulse" style={{ animationDelay: `${i * 0.06}s` }} />
            ))}
          </div>
        )}

        {!loading && filtered?.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white py-20 text-center">
            <Search className="h-10 w-10 text-slate-300 mb-3" />
            <p className="font-medium text-slate-700">{t("no_results", lang)}</p>
            <p className="mt-1 text-sm text-slate-400">{L(EXPLORE_TEXT.try_different)}</p>
            <button onClick={() => { setQuery(""); setActiveCat(undefined); }} className="mt-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 transition-colors">
              {L(EXPLORE_TEXT.clear_filters)}
            </button>
          </div>
        )}

        {!loading && filtered && filtered.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d, i) => (
              <div key={d.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 12) * 0.04}s` }}>
                <DestinationCard d={d} />
              </div>
            ))}
          </div>
        )}

        <InternalLinks heading={L(EXPLORE_TEXT.continue)} />
      </div>
    </div>
  );
}
