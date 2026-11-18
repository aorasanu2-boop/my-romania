import { useMemo, useState } from "react";
import { Castle, Mountain, Building2, Waves, Church, Droplets, BedDouble, Utensils, Calendar, ShoppingBag, BookOpen, Route } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { tx } from "../lib/format";
import { REGIONS } from "../lib/regions";
import type { RegionKey } from "../lib/types";
import type { MapPin } from "../lib/hooks";

export type FilterKind = "attraction" | "hotel" | "restaurant" | "event" | "product" | "guide" | "route";

const FILTERS: { key: FilterKind; labelKey: Parameters<typeof t>[0]; icon: any; color: string }[] = [
  { key: "attraction", labelKey: "filter_attractions", icon: Castle, color: "#dc2626" },
  { key: "hotel", labelKey: "filter_hotels", icon: BedDouble, color: "#14b8a6" },
  { key: "restaurant", labelKey: "filter_restaurants", icon: Utensils, color: "#f59e0b" },
  { key: "event", labelKey: "filter_events", icon: Calendar, color: "#7c3aed" },
  { key: "product", labelKey: "filter_products", icon: ShoppingBag, color: "#059669" },
  { key: "guide", labelKey: "filter_guides", icon: BookOpen, color: "#2563eb" },
  { key: "route", labelKey: "filter_routes", icon: Route, color: "#ea580c" },
];

interface Props {
  pins: MapPin[];
  activeRegion: RegionKey | null;
  onSelectRegion: (key: RegionKey) => void;
  onPinClick?: (pin: MapPin) => void;
  filters: Set<FilterKind>;
  onToggleFilter: (f: FilterKind) => void;
  regionCounts: Record<RegionKey, Partial<Record<FilterKind, number>>>;
}

/**
 * Romania outline background (matches the viewBox 0..1000 x 0..560 of the region paths).
 */
const ROMANIA_BG = "M270,40 L380,30 L470,50 L540,40 L620,55 L700,45 L760,70 L820,60 L880,95 L920,140 L940,180 L950,230 L930,275 L900,305 L860,335 L830,360 L800,395 L760,420 L720,432 L670,440 L620,445 L560,452 L500,455 L440,450 L380,440 L330,420 L290,395 L260,365 L240,330 L230,290 L235,250 L220,210 L200,170 L180,140 L200,100 L230,65 Z";

export function InteractiveMap({ pins, activeRegion, onSelectRegion, onPinClick, filters, onToggleFilter, regionCounts }: Props) {
  const { lang } = useApp();
  const [hoverRegion, setHoverRegion] = useState<RegionKey | null>(null);
  const [hoverPin, setHoverPin] = useState<string | null>(null);

  // project lat/lng to viewBox coordinates
  const LAT_MIN = 43.6, LAT_MAX = 48.4, LNG_MIN = 20.2, LNG_MAX = 29.8;
  const project = (lat: number, lng: number) => ({
    x: ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 1000,
    y: ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 560,
  });

  const visiblePins = useMemo(
    () => pins.filter((p) => filters.has(p.kind as FilterKind) && (!activeRegion || p.regionKey === activeRegion)),
    [pins, filters, activeRegion]
  );

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-ink-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50/40 shadow-lift">
      {/* filter bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-200 bg-white/80 px-4 py-3 backdrop-blur">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-ink-500">{t("filters", lang)}</span>
        {FILTERS.map((f) => {
          const Icon = f.icon;
          const active = filters.has(f.key);
          const count = visiblePins.length; // not per-filter for brevity
          return (
            <button
              key={f.key}
              onClick={() => onToggleFilter(f.key)}
              className={`group flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                active
                  ? "border-transparent text-white shadow-soft"
                  : "border-ink-200 bg-white text-ink-600 hover:bg-ink-50"
              }`}
              style={active ? { backgroundColor: f.color } : undefined}
            >
              <Icon className="h-3.5 w-3.5" />
              {t(f.labelKey, lang)}
              <span className={`ml-0.5 rounded-full px-1.5 text-[10px] ${active ? "bg-white/25" : "bg-ink-100 text-ink-500"}`}>
                {f.key === "guide" || f.key === "route" ? "·" : count}
              </span>
            </button>
          );
        })}
      </div>

      {/* the map */}
      <div className="relative aspect-[1000/560] w-full">
        <svg viewBox="0 0 1000 560" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0c1019" strokeWidth="0.6" opacity="0.07" />
            </pattern>
            <filter id="rom-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0c1019" floodOpacity="0.18" />
            </filter>
            <filter id="pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0c1019" floodOpacity="0.35" />
            </filter>
          </defs>

          <rect width="1000" height="560" fill="url(#grid)" />

          {/* Romania outline (background) */}
          <path d={ROMANIA_BG} fill="#e0f2fe" stroke="#bfdbfe" strokeWidth="1.5" opacity="0.4" filter="url(#rom-shadow)" />

          {/* Danube river hint */}
          <path d="M280,290 Q420,310 560,300 T880,320" fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" opacity="0.4" />

          {/* regions */}
          {REGIONS.map((r, i) => {
            const isActive = activeRegion === r.key;
            const isHover = hoverRegion === r.key;
            const total = Object.values(regionCounts[r.key] ?? {}).reduce((a, b) => a + (b ?? 0), 0);
            return (
              <g key={r.key}>
                <path
                  d={r.path}
                  fill={r.color}
                  fillOpacity={isActive ? 0.85 : isHover ? 0.7 : 0.55}
                  stroke={isActive ? r.colorDark : "#fff"}
                  strokeWidth={isActive ? 2.5 : 1.5}
                  className={`region-path region-hover ${isActive ? "region-active" : ""}`}
                  style={{ animationDelay: `${i * 0.08}s`, cursor: "pointer" }}
                  onMouseEnter={() => setHoverRegion(r.key)}
                  onMouseLeave={() => setHoverRegion(null)}
                  onClick={() => onSelectRegion(r.key)}
                />
                {/* region label */}
                <g style={{ pointerEvents: "none" }}>
                  <text
                    x={parseFloat(r.path.match(/M([\d.]+),([\d.]+)/)?.[1] ?? "400") + 60}
                    y={parseFloat(r.path.match(/M([\d.]+),([\d.]+)/)?.[2] ?? "200") + 40}
                    textAnchor="middle"
                    className="display"
                    fontSize="13"
                    fontWeight="600"
                    fill="#fff"
                    stroke="rgba(12,16,25,0.5)"
                    strokeWidth="0.4"
                    paintOrder="stroke"
                  >
                    {tx(r.name, lang)}
                  </text>
                  {total > 0 && (
                    <text
                      x={parseFloat(r.path.match(/M([\d.]+),([\d.]+)/)?.[1] ?? "400") + 60}
                      y={parseFloat(r.path.match(/M([\d.]+),([\d.]+)/)?.[2] ?? "200") + 56}
                      textAnchor="middle"
                      fontSize="9"
                      fill="#fff"
                      opacity="0.85"
                    >
                      {total} {t("listings", lang)}
                    </text>
                  )}
                </g>
              </g>
            );
          })}

          {/* pins */}
          {visiblePins.map((p, i) => {
            const { x, y } = project(p.lat, p.lng);
            const palette = PIN_COLORS[p.kind] ?? PIN_COLORS.attraction;
            const isHover = hoverPin === p.id;
            const r = isHover ? 8 : 5.5;
            return (
              <g
                key={p.id}
                transform={`translate(${x},${y})`}
                className="pin-drop cursor-pointer"
                style={{ animationDelay: `${i * 0.02}s` }}
                onMouseEnter={() => setHoverPin(p.id)}
                onMouseLeave={() => setHoverPin(null)}
                onClick={() => onPinClick?.(p)}
              >
                {(isHover) && (
                  <circle r={r + 6} fill={palette} opacity="0.25" className="animate-pulse-slow" />
                )}
                <circle r={r} fill={palette} stroke="white" strokeWidth="1.8" filter="url(#pin-shadow)" />
                <circle r={r - 2.2} fill="white" opacity="0.9" />
              </g>
            );
          })}
        </svg>

        {/* hover tooltip for pin */}
        {hoverPin && (() => {
          const pin = visiblePins.find((p) => p.id === hoverPin);
          if (!pin) return null;
          const { x, y } = project(pin.lat, pin.lng);
          return (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-ink-950 px-2.5 py-1.5 text-xs text-white shadow-lift"
              style={{ left: `${(x / 1000) * 100}%`, top: `${(y / 560) * 100}%`, marginTop: "-12px" }}
            >
              <p className="font-semibold">{pin.name}</p>
              <p className="text-[10px] text-white/70">{pin.region}</p>
            </div>
          );
        })()}

        {/* legend / region picker */}
        <div className="absolute left-4 top-4 max-w-[180px] rounded-xl border border-ink-200 bg-white/90 p-2.5 shadow-soft backdrop-blur">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-500">{t("select_region", lang)}</p>
          <div className="space-y-0.5">
            {REGIONS.map((r) => (
              <button
                key={r.key}
                onClick={() => onSelectRegion(r.key)}
                onMouseEnter={() => setHoverRegion(r.key)}
                onMouseLeave={() => setHoverRegion(null)}
                className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-xs transition-colors ${
                  activeRegion === r.key ? "bg-ink-100 font-semibold text-ink-950" : "text-ink-600 hover:bg-ink-50"
                }`}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.color }} />
                <span className="truncate">{tx(r.name, lang)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* category legend */}
        <div className="absolute bottom-4 right-4 rounded-xl border border-ink-200 bg-white/90 p-3 shadow-soft backdrop-blur">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink-500">{t("filters", lang)}</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {FILTERS.map((f) => (
              <div key={f.key} className="flex items-center gap-1.5 text-[11px] text-ink-600">
                <span className="h-2 w-2 rounded-full" style={{ background: PIN_COLORS[f.key as keyof typeof PIN_COLORS] ?? f.color }} />
                {t(f.labelKey, lang)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const PIN_COLORS: Record<string, string> = {
  attraction: "#dc2626",
  hotel: "#14b8a6",
  restaurant: "#f59e0b",
  event: "#7c3aed",
  product: "#059669",
  guide: "#2563eb",
  route: "#ea580c",
};

export { Castle, Mountain, Building2, Waves, Church, Droplets };
