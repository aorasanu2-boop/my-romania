import { useMemo, useState } from "react";
import { X, Castle, BedDouble, Utensils, Calendar, ShoppingBag, BookOpen, Route, Clock, MapPin, Mountain, Navigation, ChevronRight } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { t } from "../lib/i18n";
import { tx, tc } from "../lib/format";
import { REGIONS, type RegionKey } from "../lib/regions";
import { guidesForRegion, routesForRegion, difficultyLabel, transportLabel, type TravelGuide, type TravelRoute } from "../lib/guides";
import { googleMapsRouteUrl } from "../lib/gmaps";
import type { Destination, Restaurant, Hotel, EventItem, LocalProduct } from "../lib/types";
import { DestinationCard, RestaurantCard, HotelCard, EventCard, ProductCard } from "./Cards";
import { Visual } from "./Visual";

type Tab = "attractions" | "hotels" | "restaurants" | "events" | "products" | "guides" | "routes";

const TABS: { key: Tab; labelKey: Parameters<typeof t>[0]; icon: any }[] = [
  { key: "attractions", labelKey: "tab_attractions", icon: Castle },
  { key: "hotels", labelKey: "tab_hotels", icon: BedDouble },
  { key: "restaurants", labelKey: "tab_restaurants", icon: Utensils },
  { key: "events", labelKey: "tab_events", icon: Calendar },
  { key: "products", labelKey: "tab_products", icon: ShoppingBag },
  { key: "guides", labelKey: "tab_guides", icon: BookOpen },
  { key: "routes", labelKey: "tab_routes", icon: Route },
];

interface Props {
  regionKey: RegionKey;
  onClose: () => void;
  data: {
    destinations: Destination[];
    restaurants: Restaurant[];
    hotels: Hotel[];
    events: EventItem[];
    products: LocalProduct[];
  };
}

export function RegionDrawer({ regionKey, onClose, data }: Props) {
  const { lang } = useApp();
  const region = REGIONS.find((r) => r.key === regionKey)!;
  const [tab, setTab] = useState<Tab>("attractions");
  const [activeGuide, setActiveGuide] = useState<TravelGuide | null>(null);
  const [activeRoute, setActiveRoute] = useState<TravelRoute | null>(null);

  const matches = useMemo(() => {
    const inCounties = (r: { region?: string }) => r.region ? region.counties.some((c) => c.toLowerCase() === r.region!.toLowerCase()) : false;
    return {
      destinations: data.destinations.filter(inCounties),
      restaurants: (data.restaurants as any[]).filter(inCounties),
      hotels: (data.hotels as any[]).filter(inCounties),
      events: data.events.filter(inCounties),
      products: data.products.filter(inCounties),
      guides: guidesForRegion(regionKey),
      routes: routesForRegion(regionKey),
    };
  }, [data, region, regionKey]);

  const counts: Record<Tab, number> = {
    attractions: matches.destinations.length,
    hotels: matches.hotels.length,
    restaurants: matches.restaurants.length,
    events: matches.events.length,
    products: matches.products.length,
    guides: matches.guides.length,
    routes: matches.routes.length,
  };

  return (
    <>
      {/* backdrop */}
      <div className="fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      {/* drawer */}
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-2xl flex-col bg-ink-50 shadow-2xl animate-fade-up">
        {/* hero */}
        <div className="relative h-44 shrink-0 overflow-hidden">
          <Visual themeKey={region.key === "dobrogea" ? "teal" : region.key === "transylvania" ? "crimson" : region.key === "moldova" ? "royal" : region.key === "muntenia" ? "amber" : region.key === "oltenia" ? "indigo" : region.key === "banat" ? "forest" : region.key === "crisana" ? "coral" : "earth"} className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
          <button onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/30">
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: region.color }} />
              <span className="text-xs font-semibold uppercase tracking-wider text-white/90">{tc("counties", lang)}: {region.counties.length}</span>
            </div>
            <h2 className="display mt-1 text-3xl font-semibold text-white tracking-tighter2">{tx(region.name, lang)}</h2>
            <p className="mt-1 text-sm text-white/85">{tx(region.blurb, lang)}</p>
          </div>
        </div>

        {/* tabs */}
        <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-ink-200 bg-white px-3 py-2 no-scrollbar">
          {TABS.map((tb) => {
            const Icon = tb.icon;
            const active = tab === tb.key;
            const c = counts[tb.key];
            return (
              <button
                key={tb.key}
                onClick={() => { setTab(tb.key); setActiveGuide(null); setActiveRoute(null); }}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-ink-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t(tb.labelKey, lang)}
                {c > 0 && <span className={`ml-0.5 rounded-full px-1.5 text-[10px] ${active ? "bg-white/20" : "bg-ink-100 text-ink-500"}`}>{c}</span>}
              </button>
            );
          })}
        </div>

        {/* content */}
        <div className="flex-1 overflow-y-auto p-5">
          {tab === "attractions" && <CardGrid items={matches.destinations} render={(d) => <DestinationCard d={d} />} empty={tc("no_results", lang)} />}
          {tab === "hotels" && <CardGrid items={matches.hotels} render={(h) => <HotelCard h={h} />} empty={tc("no_results", lang)} />}
          {tab === "restaurants" && <CardGrid items={matches.restaurants} render={(r) => <RestaurantCard r={r} />} empty={tc("no_results", lang)} />}
          {tab === "events" && <CardGrid items={matches.events} render={(e) => <EventCard e={e} />} empty={tc("no_results", lang)} />}
          {tab === "products" && <CardGrid items={matches.products} render={(p) => <ProductCard p={p} />} cols="grid-cols-2 sm:grid-cols-3" empty={tc("no_results", lang)} />}

          {tab === "guides" && (
            <GuidesTab guides={matches.guides} active={activeGuide} onSelect={setActiveGuide} lang={lang} />
          )}
          {tab === "routes" && (
            <RoutesTab routes={matches.routes} active={activeRoute} onSelect={setActiveRoute} lang={lang} />
          )}
        </div>

        {/* footer CTA */}
        <div className="shrink-0 border-t border-ink-200 bg-white px-5 py-3">
          <Link
            to={{ name: "explore" }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
          >
            {tc("view_full_map", lang)} <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </aside>
    </>
  );
}

function CardGrid<T>({ items, render, cols = "grid-cols-1 sm:grid-cols-2", empty }: {
  items: T[]; render: (item: T) => React.ReactNode; cols?: string; empty: string;
}) {
  if (items.length === 0) {
    return <div className="rounded-xl border border-dashed border-ink-300 bg-white p-12 text-center text-sm text-ink-400">{empty}</div>;
  }
  return <div className={`grid gap-4 ${cols}`}>{items.map((it, i) => <div key={i} className="animate-fade-up" style={{ animationDelay: `${i * 0.04}s` }}>{render(it)}</div>)}</div>;
}

function GuidesTab({ guides, active, onSelect, lang }: {
  guides: TravelGuide[]; active: TravelGuide | null; onSelect: (g: TravelGuide | null) => void; lang: import("../lib/types").Lang;
}) {
  if (guides.length === 0) {
    return <div className="rounded-xl border border-dashed border-ink-300 bg-white p-12 text-center text-sm text-ink-400">{t("no_results", lang)}</div>;
  }
  if (active) {
    return (
      <div className="space-y-4 animate-fade-in">
        <button onClick={() => onSelect(null)} className="flex items-center gap-1 text-sm text-ink-600 hover:text-ink-900">
          ← {t("back_to_map", lang)}
        </button>
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
              <BookOpen className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3 className="display text-xl font-semibold text-ink-900">{tx(active.title, lang)}</h3>
              <p className="mt-1 text-sm text-ink-600">{tx(active.summary, lang)}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Meta label={tc("days", lang)} value={`${active.durationDays}`} icon={Clock} />
            <Meta label="Season" value={tx(active.bestSeason, lang)} icon={Calendar} />
            <Meta label="Level" value={difficultyLabel(active.difficulty, lang)} icon={Mountain} />
          </div>
          <h4 className="mt-5 text-sm font-semibold text-ink-900">Highlights</h4>
          <ol className="mt-2 space-y-2">
            {active.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3 rounded-lg bg-ink-50 px-3 py-2">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-900 text-xs font-bold text-white">{i + 1}</span>
                <span className="text-sm text-ink-700">{tx(h, lang)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {guides.map((g, i) => (
        <button
          key={g.id}
          onClick={() => onSelect(g)}
          className="group flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-4 text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift animate-fade-up"
          style={{ animationDelay: `${i * 0.06}s` }}
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
              <BookOpen className="h-5 w-5 text-white" />
            </span>
            <div className="flex-1">
              <h3 className="display text-base font-semibold text-ink-900">{tx(g.title, lang)}</h3>
              <p className="text-xs text-ink-500">{g.durationDays} {tc("days", lang)} · {difficultyLabel(g.difficulty, lang)}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-ink-300 transition-all group-hover:translate-x-1 group-hover:text-ink-700" />
          </div>
          <p className="text-sm leading-relaxed text-ink-600 line-clamp-2">{tx(g.summary, lang)}</p>
        </button>
      ))}
    </div>
  );
}

function RoutesTab({ routes, active, onSelect, lang }: {
  routes: TravelRoute[]; active: TravelRoute | null; onSelect: (r: TravelRoute | null) => void; lang: import("../lib/types").Lang;
}) {
  if (routes.length === 0) {
    return <div className="rounded-xl border border-dashed border-ink-300 bg-white p-12 text-center text-sm text-ink-400">{t("no_results", lang)}</div>;
  }
  if (active) {
    const stopNames = active.stops.map((s) => tx(s.name, lang));
    return (
      <div className="space-y-4 animate-fade-in">
        <button onClick={() => onSelect(null)} className="flex items-center gap-1 text-sm text-ink-600 hover:text-ink-900">
          ← {t("back_to_map", lang)}
        </button>
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500">
              <Route className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3 className="display text-xl font-semibold text-ink-900">{tx(active.name, lang)}</h3>
              <p className="mt-1 text-sm text-ink-600">{tx(active.description, lang)}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Meta label={tc("km", lang)} value={`${active.distanceKm}`} icon={MapPin} />
            <Meta label={tc("days", lang)} value={`${active.durationDays}`} icon={Clock} />
            <Meta label="Transport" value={transportLabel(active.transport, lang)} icon={Navigation} />
          </div>
          <h4 className="mt-5 text-sm font-semibold text-ink-900">{tc("route_stops", lang)} ({active.stops.length})</h4>
          <div className="relative mt-3 space-y-3 pl-4">
            <div className="absolute left-1.5 top-1 bottom-1 w-px bg-ink-200" />
            {active.stops.map((s, i) => (
              <div key={i} className="relative flex items-center gap-3">
                <span className="absolute -left-3 grid h-6 w-6 place-items-center rounded-full bg-romania-red text-[10px] font-bold text-white ring-4 ring-white">{i + 1}</span>
                <span className="text-sm text-ink-700">{tx(s.name, lang)}</span>
              </div>
            ))}
          </div>
          <a
            href={googleMapsRouteUrl(stopNames)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-romania-red px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
          >
            <Navigation className="h-4 w-4" /> {tc("directions", lang)} — Google Maps
          </a>
        </div>
      </div>
    );
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {routes.map((r, i) => (
        <button
          key={r.id}
          onClick={() => onSelect(r)}
          className="group flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-4 text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift animate-fade-up"
          style={{ animationDelay: `${i * 0.06}s` }}
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500">
              <Route className="h-5 w-5 text-white" />
            </span>
            <div className="flex-1">
              <h3 className="display text-base font-semibold text-ink-900">{tx(r.name, lang)}</h3>
              <p className="text-xs text-ink-500">{r.distanceKm} {tc("km", lang)} · {r.durationDays} {tc("days", lang)} · {transportLabel(r.transport, lang)}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-ink-300 transition-all group-hover:translate-x-1 group-hover:text-ink-700" />
          </div>
          <p className="text-sm leading-relaxed text-ink-600 line-clamp-2">{tx(r.description, lang)}</p>
          <div className="flex items-center gap-1 text-xs text-ink-500">
            <MapPin className="h-3 w-3" />
            {r.stops.length} {tc("route_stops", lang)}
          </div>
        </button>
      ))}
    </div>
  );
}

function Meta({ label, value, icon: Icon }: { label: string; value: string; icon: any }) {
  return (
    <div className="rounded-lg border border-ink-200 bg-ink-50 px-3 py-2">
      <p className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-ink-400"><Icon className="h-3 w-3" /> {label}</p>
      <p className="mt-0.5 text-sm font-semibold text-ink-900">{value}</p>
    </div>
  );
}
