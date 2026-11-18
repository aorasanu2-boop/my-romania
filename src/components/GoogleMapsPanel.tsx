import { useMemo } from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { googleMapsEmbedUrl, googleMapsDirectionsUrl } from "../lib/gmaps";
import type { TravelRoute } from "../lib/guides";
import { tx } from "../lib/format";
import { transportLabel } from "../lib/guides";


interface Props {
  /** Query: either a place name or lat,lng */
  query: string;
  zoom?: number;
  label?: string;
  route?: TravelRoute | null;
}

export function GoogleMapsPanel({ query, zoom = 11, label, route }: Props) {
  const { lang } = useApp();
  const embedUrl = useMemo(() => {
    if (route && route.stops.length >= 2) {
      // For routes, build a directions-style query using the stops
      const stops = route.stops.map((s) => tx(s.name, lang)).join(" to ");
      return googleMapsEmbedUrl({ q: stops, zoom: 7 });
    }
    return googleMapsEmbedUrl({ q: query, zoom });
  }, [query, zoom, route, lang]);

  const externalUrl = useMemo(() => {
    if (route && route.stops.length >= 2) {
      const stops = route.stops.map((s) => tx(s.name, lang));
      return googleMapsDirectionsUrl(stops[0], stops[stops.length - 1]);
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }, [query, route, lang]);

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
      <div className="flex items-center justify-between border-b border-ink-100 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500">
            <MapPin className="h-3.5 w-3.5 text-white" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink-900">{t("google_maps", lang)}</p>
            {label && <p className="text-[11px] text-ink-500">{label}</p>}
          </div>
        </div>
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 rounded-full border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-700 transition-colors hover:bg-ink-50"
        >
          {route ? <><Navigation className="h-3 w-3" /> {t("directions", lang)}</> : <><ExternalLink className="h-3 w-3" /> {t("open_maps", lang)}</>}
        </a>
      </div>
      <div className="relative aspect-[4/3] w-full bg-ink-100">
        <iframe
          key={embedUrl}
          src={embedUrl}
          className="absolute inset-0 h-full w-full"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          title="Google Maps"
        />
      </div>
      {route && (
        <div className="border-t border-ink-100 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{t("tab_routes", lang)} · {transportLabel(route.transport, lang)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1 text-xs text-ink-700">
            {route.stops.map((s, i) => (
              <span key={i} className="flex items-center gap-1">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-ink-900 text-[10px] font-bold text-white">{i + 1}</span>
                {tx(s.name, lang)}
                {i < route.stops.length - 1 && <span className="mx-1 text-ink-300">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
