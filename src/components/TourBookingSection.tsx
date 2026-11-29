import { useEffect, useRef, useState } from "react";
import { ExternalLink, Ticket } from "lucide-react";
import type { Lang } from "../lib/types";
import {
  GYG_PARTNER_ID,
  getYourGuideLocale,
  getYourGuideSearchUrl,
  loadGetYourGuideScript,
} from "../lib/getyourguide";

const WIDGET_TIMEOUT_MS = 8000;

// Slugs without tour markets of their own map to the nearest tourist hub
// so the booking widget searches a location GetYourGuide actually covers.
const CITY_FALLBACKS: Record<string, string> = {
  "barajul-paltinu": "Sinaia",
  "valea-doftanei": "Sinaia",
  "2-mai": "Constanta",
  "olimp": "Mangalia",
  "saturn": "Mangalia",
  "venus": "Mangalia",
  "eforie-sud": "Constanta",
};

export function TourBookingSection({ query, lang, slug }: { query: string; lang: Lang; slug?: string }) {
  const cityFallback = slug ? CITY_FALLBACKS[slug] : undefined;
  const searchQuery = `${query}, ${cityFallback ?? "Romania"}`;
  const searchUrl = getYourGuideSearchUrl(searchQuery);

  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (active && containerRef.current && containerRef.current.childElementCount === 0) {
        setFallback(true);
      }
    }, WIDGET_TIMEOUT_MS);

    loadGetYourGuideScript().catch(() => {
      if (active) setFallback(true);
    });

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [searchQuery]);

  return (
    <section aria-labelledby="tours-heading" className="mt-10 border-t border-slate-200 pt-8">
      <div className="flex items-center gap-2">
        <Ticket className="h-5 w-5 text-blue-600" />
        <h2 id="tours-heading" className="text-xl font-semibold text-slate-900">Book tours & activities</h2>
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-600">Guided tours and activities near {searchQuery}, booked through GetYourGuide.</p>

      {fallback ? (
        <a
          href={searchUrl}
          target="_blank"
          rel="sponsored noopener"
          className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
        >
          <span>Search tours for {searchQuery} on GetYourGuide</span>
          <ExternalLink className="h-4 w-4 shrink-0 text-blue-600" />
        </a>
      ) : (
        <div
          key={searchQuery}
          ref={containerRef}
          className="mt-5 min-h-[200px] overflow-hidden rounded-2xl bg-white"
          data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
          data-gyg-locale-code={getYourGuideLocale(lang)}
          data-gyg-widget="activities"
          data-gyg-number-of-items="4"
          data-gyg-partner-id={GYG_PARTNER_ID}
          data-gyg-q={searchQuery}
          data-gyg-currency="EUR"
        />
      )}

      <p className="mt-3 text-xs leading-5 text-slate-500">
        We may earn a commission if you book through these links, at no extra cost to you.
        </p>
    </section>
  );
}
