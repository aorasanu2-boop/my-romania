import { useMemo, useState } from "react";
import { Map as MapIcon, Sparkles, Globe } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { tx } from "../lib/format";
import { useAllListings, toPins, type MapPin } from "../lib/hooks";
import { REGIONS, countyToRegion, type RegionKey } from "../lib/regions";
import { guidesForRegion, routesForRegion } from "../lib/guides";
import { InteractiveMap, type FilterKind } from "../components/InteractiveMap";
import { RegionDrawer } from "../components/RegionDrawer";
import { GoogleMapsPanel } from "../components/GoogleMapsPanel";
import { InternalLinks } from "../components/InternalLinks";

export function MapPage() {
  const { lang } = useApp();
  const [all, loading] = useAllListings();
  const [activeRegion, setActiveRegion] = useState<RegionKey | null>(null);
  const [focusPin, setFocusPin] = useState<MapPin | null>(null);
  const [filters, setFilters] = useState<Set<FilterKind>>(
    new Set(["attraction", "hotel", "restaurant", "event", "product", "guide", "route"])
  );

  const pins = useMemo(() => toPins(all), [all]);

  const regionCounts = useMemo(() => {
    const counts: Record<RegionKey, Partial<Record<FilterKind, number>>> = {} as any;
    for (const r of REGIONS) counts[r.key] = {};
    for (const pin of pins) {
      if (pin.regionKey && counts[pin.regionKey]) {
        counts[pin.regionKey][pin.kind as FilterKind] = (counts[pin.regionKey][pin.kind as FilterKind] ?? 0) + 1;
      }
    }
    // add guide/route counts
    for (const r of REGIONS) {
      counts[r.key].guide = guidesForRegion(r.key).length;
      counts[r.key].route = routesForRegion(r.key).length;
    }
    return counts;
  }, [pins]);

  const toggleFilter = (f: FilterKind) => {
    setFilters((prev) => {
      const next = new Set(prev);
      if (next.has(f)) next.delete(f); else next.add(f);
      return next;
    });
  };

  const activeRegionData = activeRegion ? REGIONS.find((r) => r.key === activeRegion)! : null;

  const focusQuery = focusPin
    ? `${focusPin.lat},${focusPin.lng}`
    : activeRegionData
      ? `${tx(activeRegionData.name, lang)}, Romania`
      : "Romania";

  return (
    <div className="min-h-screen bg-ink-50 pt-16">
      {/* hero */}
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-romania-blue via-blue-900 to-ink-950">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-romania-yellow/30 blur-3xl animate-aurora" />
        <div className="pointer-events-none absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-romania-red/30 blur-3xl animate-aurora" style={{ animationDelay: "6s" }} />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 backdrop-blur">
              <MapIcon className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="display text-3xl font-semibold text-white sm:text-4xl tracking-tighter2">{t("map_title", lang)}</h1>
              <p className="mt-1 max-w-2xl text-white/80">{t("map_subtitle", lang)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {loading || !all ? (
          <div className="grid place-items-center rounded-3xl border border-ink-200 bg-white p-24">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-romania-red" />
            <p className="mt-4 text-sm text-ink-500">{t("loading", lang)}</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            {/* interactive map */}
            <div className="space-y-4">
              <InteractiveMap
                pins={pins}
                activeRegion={activeRegion}
                onSelectRegion={(k) => { setActiveRegion(k); setFocusPin(null); }}
                onPinClick={(p) => { setFocusPin(p); setActiveRegion(p.regionKey); }}
                filters={filters}
                onToggleFilter={toggleFilter}
                regionCounts={regionCounts}
              />
              <p className="text-center text-xs text-ink-400">{t("click_region", lang)}</p>
            </div>

            {/* Google Maps panel */}
            <div className="space-y-4">
              <GoogleMapsPanel
                query={focusQuery}
                zoom={focusPin ? 13 : activeRegion ? 8 : 7}
                label={focusPin ? focusPin.name : activeRegionData ? tx(activeRegionData.name, lang) : "Romania"}
              />

              {/* region quick stats */}
              <section aria-labelledby="regions-heading" className="rounded-2xl border border-ink-200 bg-white p-4 shadow-soft">
                <h2 id="regions-heading" className="sr-only">Romania travel regions</h2>
                <div className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                  <Globe className="h-4 w-4 text-romania-blue" />
                  {REGIONS.length} {t("select_region", lang).toLowerCase()}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {REGIONS.map((r) => {
                    const total = Object.values(regionCounts[r.key]).reduce((a, b) => a + (b ?? 0), 0);
                    return (
                      <button
                        key={r.key}
                        onClick={() => { setActiveRegion(r.key); setFocusPin(null); }}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left transition-all hover:-translate-y-0.5 ${
                          activeRegion === r.key ? "border-ink-900 bg-ink-900 text-white" : "border-ink-200 bg-ink-50 text-ink-700 hover:bg-white"
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: r.color }} />
                          <span className="truncate text-xs font-medium">{tx(r.name, lang)}</span>
                        </span>
                        <span className={`ml-2 text-[11px] ${activeRegion === r.key ? "text-white/70" : "text-ink-400"}`}>{total}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>

      {/* drawer */}
      {activeRegion && all && (
        <RegionDrawer
          regionKey={activeRegion}
          onClose={() => { setActiveRegion(null); setFocusPin(null); }}
          data={all}
        />
      )}

      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <InternalLinks heading="Continue exploring Romania" />
      </div>
    </div>
  );
}

export { Sparkles, countyToRegion };
