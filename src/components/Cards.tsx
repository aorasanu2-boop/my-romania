import { Star, MapPin, Calendar, Heart, ExternalLink } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { tx, tc, formatDate } from "../lib/format";
import { theme } from "../components/Visual";
import { Visual } from "../components/Visual";
import type { Destination, Hotel, Restaurant, EventItem, LocalProduct } from "../lib/types";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`h-3 w-3 ${i <= Math.round(rating) ? "fill-gold-400 text-gold-400" : "text-ink-300"}`} />
      ))}
      <span className="ml-1 text-xs font-semibold text-ink-700">{Number(rating).toFixed(1)}</span>
    </div>
  );
}

const CATEGORY_THEMES: Record<string, string> = {
  "castle": "castle", "ski-resort": "mountain", "beach": "seaside",
  "unesco": "heritage", "mountain": "mountain", "city": "city",
  "monastery": "heritage", "national-park": "forest",
};

const CARD = "group flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift";

export function DestinationCard({ d }: { d: Destination }) {
  const { lang } = useApp();
  const themeKey = CATEGORY_THEMES[d.category] ?? d.category;
  return (
    <Link to={{ name: "destination", slug: d.slug }} className={CARD}>
      <div className="relative aspect-[4/3] overflow-hidden">
        {d.image_url ? (
          <img src={d.image_url} alt={d.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <Visual themeKey={themeKey} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className="rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/90 backdrop-blur capitalize">
            {d.category.replace(/-/g, " ")}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <p className="flex items-center gap-1 text-xs text-white/80">
            <MapPin className="h-3 w-3" />
            {d.county ? `${d.county}, ` : ""}{d.region}
          </p>
          <h3 className="display mt-0.5 text-xl font-semibold text-white tracking-tightish line-clamp-1">{d.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-sm leading-relaxed text-ink-600 line-clamp-2">{d.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <Stars rating={d.rating} />
          <span className="text-xs font-medium text-romania-red group-hover:underline">{tc("explore", lang)} →</span>
        </div>
      </div>
    </Link>
  );
}

export function HotelCard({ h }: { h: Hotel }) {
  return (
    <div className={CARD}>
      <div className="relative aspect-[5/3] overflow-hidden">
        {h.image_url ? (
          <img src={h.image_url} alt={h.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <Visual themeKey="city" className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <div className="absolute top-3 left-3">
          {h.type && (
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/90 backdrop-blur capitalize">
              {h.type}
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="display text-lg font-semibold text-white tracking-tightish">{h.name}</h3>
          {h.city && <p className="flex items-center gap-1 text-xs text-white/80"><MapPin className="h-3 w-3" />{h.city}</p>}
        </div>
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 p-4">
        <p className="text-sm leading-relaxed text-ink-600 line-clamp-2 flex-1">{h.description ?? "A quality hotel in Romania."}</p>
        <div className="shrink-0 text-right">
          <Stars rating={h.rating} />
          {h.booking_url && (
            <a href={h.booking_url} target="_blank" rel="noopener noreferrer"
               className="mt-1.5 flex items-center gap-1 text-xs font-medium text-romania-red hover:underline"
               onClick={e => e.stopPropagation()}>
              Book <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function RestaurantCard({ r }: { r: Restaurant }) {
  return (
    <div className={CARD}>
      <div className="relative aspect-[5/3] overflow-hidden">
        {r.image_url ? (
          <img src={r.image_url} alt={r.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <Visual themeKey="gastronomy" className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          {r.cuisine && <span className="rounded-full bg-gold-400/90 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ink-900">{r.cuisine}</span>}
          <h3 className="display mt-1.5 text-lg font-semibold text-white tracking-tightish">{r.name}</h3>
          {r.address && <p className="text-xs text-white/80">{r.address}</p>}
        </div>
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 p-4">
        <p className="text-sm leading-relaxed text-ink-600 line-clamp-2 flex-1">{r.description ?? "A fine Romanian dining experience."}</p>
        <Stars rating={r.rating} />
      </div>
    </div>
  );
}

export function EventCard({ e }: { e: EventItem }) {
  const { lang } = useApp();
  const dateRange =
    e.end_date && e.end_date !== e.start_date
      ? `${formatDate(e.start_date, lang)} – ${formatDate(e.end_date, lang)}`
      : formatDate(e.start_date, lang);
  return (
    <Link to={{ name: "destination", slug: e.slug }} className={CARD}>
      <div className="relative aspect-[5/3] overflow-hidden">
        <Visual themeKey={e.image_theme} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
            <Calendar className="h-3 w-3" /> {dateRange}
          </span>
          <h3 className="display mt-1.5 text-lg font-semibold text-white tracking-tightish">{tx(e.name, lang)}</h3>
          <p className="flex items-center gap-1 text-xs text-white/80">
            <MapPin className="h-3 w-3 shrink-0" />{tx(e.location, lang)}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-sm font-medium text-ink-700 line-clamp-1">{tx(e.short_desc, lang)}</p>
        <p className="text-sm leading-relaxed text-ink-600 line-clamp-3">{tx(e.description, lang)}</p>
      </div>
    </Link>
  );
}

export function ProductCard({ p }: { p: LocalProduct }) {
  const { lang } = useApp();
  return (
    <Link to={{ name: "destination", slug: p.slug }} className={CARD}>
      <div className="relative aspect-square overflow-hidden">
        <Visual themeKey={p.image_theme} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <span className="rounded-full bg-gold-400/90 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ink-900">{p.category}</span>
          <h3 className="display mt-1.5 text-lg font-semibold text-white tracking-tightish">{tx(p.name, lang)}</h3>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-between p-4">
        <p className="text-sm leading-relaxed text-ink-600 line-clamp-2 pr-3">{tx(p.short_desc, lang)}</p>
        <p className="text-base font-bold text-romania-red">€{p.price}</p>
      </div>
    </Link>
  );
}

export { Heart, theme };
