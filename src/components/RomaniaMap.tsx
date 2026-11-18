import { useMemo, useState } from "react";
import { MapPin, X } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { tc } from "../lib/format";
import { theme } from "../lib/theme";
import type { MapPin as Pin } from "../lib/hooks";

/**
 * Romania's rough bounding box: lat 43.6-48.3, lng 20.3-29.7.
 * We project lat/lng onto the SVG viewBox 0..1000 x 0..500.
 */
const LAT_MIN = 43.5, LAT_MAX = 48.4;
const LNG_MIN = 20.2, LNG_MAX = 29.8;

function project(lat: number, lng: number) {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 1000;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 500;
  return { x, y };
}

/** Simplified Romania outline polygon (rough silhouette). */
const ROMANIA_PATH =
  "M 270,40 L 380,30 L 470,50 L 540,40 L 620,55 L 700,45 L 760,70 L 820,60 L 880,95 L 920,140 " +
  "L 940,180 L 950,230 L 930,275 L 900,305 L 860,335 L 830,360 L 800,395 L 760,420 L 720,432 " +
  "L 670,440 L 620,445 L 560,452 L 500,455 L 440,450 L 380,440 L 330,420 L 290,395 L 260,365 " +
  "L 240,330 L 230,290 L 235,250 L 220,210 L 200,170 L 180,140 L 200,100 L 230,65 Z";

interface Props {
  pins: Pin[];
  height?: string;
}

export function RomaniaMap({ pins, height = "h-[460px]" }: Props) {
  const { lang } = useApp();
  const [active, setActive] = useState<Pin | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  const positioned = useMemo(
    () => pins.filter((p) => p.lat != null && p.lng != null).map((p) => ({ ...p, ...project(p.lat!, p.lng!) })),
    [pins]
  );

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-ink-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50/40 ${height}`}>
      {/* decorative grid */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.07]" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0c1019" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <svg viewBox="0 0 1000 500" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="romania-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#bfdbfe" />
          </linearGradient>
          <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0c1019" floodOpacity="0.18" />
          </filter>
        </defs>

        <path
          d={ROMANIA_PATH}
          fill="url(#romania-fill)"
          stroke="#002B7F"
          strokeWidth="2"
          strokeLinejoin="round"
          filter="url(#soft-shadow)"
        />

        {/* rivers hint */}
        <path d="M 280,250 Q 420,270 560,260 T 880,280" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />

        {positioned.map((p) => {
          const pal = theme(p.theme);
          const isActive = active?.id === p.id;
          const isHover = hover === p.id;
          const r = isActive || isHover ? 9 : 6;
          return (
            <g
              key={p.id}
              transform={`translate(${p.x},${p.y})`}
              className="cursor-pointer"
              onMouseEnter={() => setHover(p.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setActive(p)}
            >
              {(isHover || isActive) && (
                <circle r={r + 8} fill={pal.glow} opacity="0.25" className="animate-pulse-slow" />
              )}
              <circle r={r} fill={pal.to} stroke="white" strokeWidth="2" className="transition-all" />
              <circle r={r - 2.5} fill={pal.from} />
              <circle r="1.6" fill="white" />
            </g>
          );
        })}
      </svg>

      {/* legend */}
      <div className="absolute left-4 top-4 rounded-xl border border-ink-200 bg-white/90 px-3 py-2 text-xs shadow-soft backdrop-blur">
        <p className="font-semibold text-ink-800">{tc("section_map", lang)}</p>
        <p className="mt-0.5 text-ink-500">{positioned.length} {tc("nav_destinations", lang).toLowerCase()}</p>
      </div>

      {/* tooltip / popup */}
      {active && (
        <div className="absolute right-4 top-4 w-64 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-lift">
          <div className="flex items-center justify-between border-b border-ink-100 px-3 py-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{active.category}</p>
            <button onClick={() => setActive(null)} className="text-ink-400 hover:text-ink-700"><X className="h-3.5 w-3.5" /></button>
          </div>
          <div className="p-3">
            <h4 className="display text-base font-semibold text-ink-900">{active.name}</h4>
            <Link
              to={{ name: "destination", slug: active.slug }}
              className="mt-2 flex items-center gap-1 text-xs font-medium text-romania-red hover:underline"
            >
              <MapPin className="h-3 w-3" /> {tc("explore", lang)} →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
