import { useState } from "react";
import { Mountain, Bike, TrendingUp, Clock, Ruler, ChevronRight, Filter } from "lucide-react";
import { useApp } from "../lib/store";
import { tx } from "../lib/format";
import { useHikingRoutes, useBikeRoutes } from "../lib/hooks";
import { Link } from "../lib/router";
import type { HikingRoute, BikeRoute } from "../lib/types";
import type { Route } from "../lib/router";
import type { Lang } from "../lib/types";
import { InternalLinks } from "../components/InternalLinks";

type Tab = "hiking" | "cycling";
type Difficulty = "all" | "easy" | "moderate" | "hard" | "expert";

const DIFFICULTY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  easy:     { bg: "bg-emerald-100", text: "text-emerald-700", label: "Easy" },
  moderate: { bg: "bg-amber-100",   text: "text-amber-700",   label: "Moderate" },
  hard:     { bg: "bg-orange-100",  text: "text-orange-700",  label: "Hard" },
  expert:   { bg: "bg-red-100",     text: "text-red-700",     label: "Expert" },
};

const HERO_IMAGES = [
  "/images/carpathians.jpg",
  "/images/bicaz-gorge.jpg",
];

const HIKING_IMAGES: Record<string, string> = {
  fagaras: "/images/carpathians.jpg",
  karst: "/images/bicaz-gorge.jpg",
  bucegi: "/images/bucegi-mountains.jpg",
  retezat: "/images/retezat.jpg",
  ceahlau: "/images/carpathians.jpg",
};

const BIKE_IMAGES: Record<string, string> = {
  trail: "/images/biertan.jpg",
  saxon: "/images/biertan.jpg",
  delta: "/images/danube-delta.jpg",
};

function DifficultyBadge({ d }: { d: string }) {
  const c = DIFFICULTY_COLORS[d] ?? DIFFICULTY_COLORS.moderate;
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${c.bg} ${c.text}`}>{c.label}</span>;
}

function HikingCard({ route, lang, to }: { route: HikingRoute; lang: Lang; to: Route }) {
  return (
    <Link to={to} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 text-left w-full">
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-emerald-900 to-slate-800">
        <img src={HIKING_IMAGES[route.image_theme] ?? "/images/carpathians.jpg"} alt={`${tx(route.name, lang)} hiking route in Romania`} className="h-full w-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <DifficultyBadge d={route.difficulty} />
          <span className="flex items-center gap-1 text-xs font-medium text-white/90">
            <Mountain className="h-3 w-3" /> {route.elevation_m ? `${route.elevation_m}m` : "–"}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">{tx(route.name, lang)}</h3>
        <p className="mt-1 text-sm text-slate-500 line-clamp-2">{tx(route.short_desc, lang)}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> {route.distance_km ? `${route.distance_km} km` : "–"}</span>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {route.duration_h ? `${route.duration_h}h` : "–"}</span>
          <span className="flex items-center gap-1"><TrendingUp className="h-3.5 w-3.5" /> {route.elevation_m ? `${route.elevation_m}m` : "–"}</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400 capitalize">{route.region}</span>
          <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">View Trail <ChevronRight className="h-3 w-3" /></span>
        </div>
      </div>
    </Link>
  );
}

function BikeCard({ route, lang }: { route: BikeRoute; lang: Lang }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-blue-900 to-slate-800">
        <img src={BIKE_IMAGES[route.image_theme] ?? "/images/biertan.jpg"} alt={`${tx(route.name, lang)} cycling route in Romania`} className="h-full w-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <DifficultyBadge d={route.difficulty} />
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium text-white backdrop-blur capitalize">{route.route_type}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">{tx(route.name, lang)}</h3>
        <p className="mt-1 text-sm text-slate-500 line-clamp-2">{tx(route.short_desc, lang)}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> {route.distance_km ? `${route.distance_km} km` : "–"}</span>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {route.duration_h ? `${route.duration_h}h` : "–"}</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400 capitalize">{route.region}</span>
          <span className="flex items-center gap-1 text-xs font-medium text-blue-600">View Route <ChevronRight className="h-3 w-3" /></span>
        </div>
      </div>
    </div>
  );
}

export function RoutesPage() {
  const { lang } = useApp();
  const [tab, setTab] = useState<Tab>("hiking");
  const [difficulty, setDifficulty] = useState<Difficulty>("all");
  const [hikingRoutes, hikingLoading, hikingError] = useHikingRoutes();
  const [bikeRoutes, bikeLoading, bikeError] = useBikeRoutes();

  const filteredHiking = (hikingRoutes ?? []).filter(r => difficulty === "all" || r.difficulty === difficulty);
  const filteredBike = (bikeRoutes ?? []).filter(r => difficulty === "all" || r.difficulty === difficulty);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden pt-20 sm:pt-16" style={{ background: "linear-gradient(135deg, #064e3b 0%, #065f46 40%, #1e3a5f 100%)" }}>
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <img src={HERO_IMAGES[0]} alt="Carpathian Mountains hiking landscape in Romania" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/50 to-emerald-950/80" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-10 pt-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-200 mb-5">
            <Mountain className="h-4 w-4" /> Outdoor Adventures
          </div>
          <h1 className="display text-4xl font-semibold text-white tracking-tight sm:text-5xl">
            Hiking & Cycling Routes
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-emerald-100/80 sm:text-lg">
            From the Fagaras Ridge to the Danube Delta, explore Romania's most spectacular trails and cycling paths.
          </p>

          <div className="mt-8 flex items-center gap-3 flex-wrap">
            <div className="inline-flex rounded-2xl bg-white/10 backdrop-blur p-1 gap-1">
              {(["hiking", "cycling"] as Tab[]).map(t => (
                <button key={t} onClick={() => setTab(t)}
                  className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium capitalize transition-all ${tab === t ? "bg-white text-slate-900 shadow" : "text-white/80 hover:text-white"}`}>
                  {t === "hiking" ? <Mountain className="h-4 w-4" /> : <Bike className="h-4 w-4" />}
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
            <Filter className="h-4 w-4" /> Difficulty:
          </div>
          {(["all", "easy", "moderate", "hard", "expert"] as Difficulty[]).map(d => (
            <button key={d} onClick={() => setDifficulty(d)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition-all ${difficulty === d ? "border-slate-800 bg-slate-800 text-white" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}>
              {d === "all" ? "All Levels" : d}
            </button>
          ))}
        </div>

        {tab === "hiking" && (
          <section aria-labelledby="hiking-routes-heading">
            <h2 id="hiking-routes-heading" className="mb-5 text-2xl font-semibold text-slate-900">Hiking routes in Romania</h2>
            {hikingLoading ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => <div key={i} className="h-72 rounded-2xl bg-slate-200 animate-pulse" />)}
              </div>
            ) : hikingError ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center text-sm text-red-700">Unable to load hiking routes: {hikingError}</div>
            ) : filteredHiking.length === 0 ? (
              <div className="py-20 text-center text-slate-500">No hiking routes found for the selected difficulty.</div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredHiking.map(route => <HikingCard key={route.id} route={route} lang={lang} to={{ name: "route", slug: route.slug }} />)}
              </div>
            )}
          </section>
        )}

        {tab === "cycling" && (
          <section aria-labelledby="cycling-routes-heading">
            <h2 id="cycling-routes-heading" className="mb-5 text-2xl font-semibold text-slate-900">Cycling routes in Romania</h2>
            {bikeLoading ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(3)].map((_, i) => <div key={i} className="h-72 rounded-2xl bg-slate-200 animate-pulse" />)}
              </div>
            ) : bikeError ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center text-sm text-red-700">Unable to load cycling routes: {bikeError}</div>
            ) : filteredBike.length === 0 ? (
              <div className="py-20 text-center text-slate-500">No cycling routes found for the selected difficulty.</div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBike.map(route => <BikeCard key={route.id} route={route} lang={lang} />)}
              </div>
            )}
          </section>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <InternalLinks heading="Continue exploring Romania" />
      </div>
    </div>
  );
}
