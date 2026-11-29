import { useEffect, useRef, useState } from "react";
import { ExternalLink, Ticket } from "lucide-react";
import type { Lang } from "../lib/types";
import {
  GYG_PARTNER_ID,
  getYourGuideLocale,
  getYourGuideQuery,
  getYourGuideSearchUrl,
  loadGetYourGuideScript,
} from "../lib/getyourguide";

const WIDGET_TIMEOUT_MS = 8000;

export function TourBookingSection({ slug, name, lang }: { slug: string; name: string; lang: Lang }) {
  const query = getYourGuideQuery(slug, name);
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
  }, [query]);

  const searchUrl = getYourGuideSearchUrl(query);

  return (
    <section aria-labelledby="tours-heading" className="mt-10 border-t border-slate-200 pt-8">
      <div className="flex items-center gap-2">
        <Ticket className="h-5 w-5 text-blue-600" />
        <h2 id="tours-heading" className="text-xl font-semibold text-slate-900">Book tours & activities</h2>
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-600">Guided tours and activities near {name}, booked through GetYourGuide.</p>

      {fallback ? (
        <a
          href={searchUrl}
          target="_blank"
          rel="sponsored noopener"
          className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
        >
          <span>Search tours near {name} on GetYourGuide</span>
          <ExternalLink className="h-4 w-4 shrink-0 text-blue-600" />
        </a>
      ) : (
        <div
          key={query}
          ref={containerRef}
          className="mt-5 min-h-[200px] overflow-hidden rounded-2xl bg-white"
          data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
          data-gyg-locale-code={getYourGuideLocale(lang)}
          data-gyg-widget="activities"
          data-gyg-number-of-items="4"
          data-gyg-partner-id={GYG_PARTNER_ID}
          data-gyg-q={query}
          data-gyg-currency="EUR"
        />
      )}

      <p className="mt-3 text-xs leading-5 text-slate-500">
        We may earn a commission if you book through these links, at no extra cost to you.
      </p>
    </section>
  );
}
