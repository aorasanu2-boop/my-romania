import { Calendar, AlertCircle } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { EventCard } from "../components/Cards";
import { useEvents } from "../lib/hooks";
import { InternalLinks } from "../components/InternalLinks";

export function EventsPage() {
  const { lang } = useApp();
  const [data, loading, error] = useEvents();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = data?.filter((e) => !e.end_date || e.end_date >= today) ?? [];

  return (
    <div className="bg-ink-50 pt-16">
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-romania-red via-rose-700 to-rose-900">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 backdrop-blur">
              <Calendar className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="display text-3xl font-semibold text-white sm:text-4xl">{t("nav_events", lang)}</h1>
              <p className="text-white/80">Festivals, concerts and cultural events across Romania — from medieval festivals in Sighisoara to film festivals in Transylvania and Christmas markets in Bucharest.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="sr-only">Festivals and cultural events in Romania</h2>
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-ink-200 bg-white">
                <div className="aspect-[5/3] animate-pulse bg-ink-100" />
                <div className="space-y-2 p-4">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-ink-100" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-ink-100" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
            <AlertCircle className="h-10 w-10 text-romania-red" />
            <p className="text-lg font-medium text-ink-700">{t("no_results", lang)}</p>
            <p className="max-w-md text-sm text-ink-500">{error}</p>
          </div>
        ) : upcoming.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((e) => <EventCard key={e.id} e={e} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
            <Calendar className="h-10 w-10 text-ink-300" />
            <p className="text-lg font-medium text-ink-700">{t("no_results", lang)}</p>
          </div>
        )}
        <InternalLinks heading="More things to do in Romania" />
      </div>
    </div>
  );
}
