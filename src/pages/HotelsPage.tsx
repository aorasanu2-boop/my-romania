import { BedDouble } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { HotelCard } from "../components/Cards";
import { useHotels } from "../lib/hooks";
import { InternalLinks } from "../components/InternalLinks";

export function HotelsPage() {
  const { lang } = useApp();
  const [data, loading, error] = useHotels();
  return (
    <div className="bg-ink-50 pt-16">
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-teal-900 via-teal-800 to-teal-600">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 backdrop-blur">
              <BedDouble className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="display text-3xl font-semibold text-white sm:text-4xl">{t("section_hotels", lang)}</h1>
              <p className="text-white/80">Find places to stay across Romania — from city hotels in Bucharest and Cluj to guesthouses in Transylvania and seaside resorts on the Black Sea coast.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="sr-only">Places to stay in Romania</h2>
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-ink-200 bg-white">
                <div className="aspect-[5/3] animate-pulse bg-ink-100" />
                <div className="space-y-2 p-4"><div className="h-4 w-3/4 animate-pulse rounded bg-ink-100" /><div className="h-3 w-1/2 animate-pulse rounded bg-ink-100" /></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center text-sm text-red-700">Unable to load hotels: {error}</div>
        ) : data && data.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((h) => <HotelCard key={h.id} h={h} />)}
          </div>
        ) : (
          <div className="py-20 text-center text-ink-500">No hotels found.</div>
        )}
        <InternalLinks heading="Plan your stay in Romania" />
      </div>
    </div>
  );
}
