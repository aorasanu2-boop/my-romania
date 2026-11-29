import { Mountain, TrendingUp, Clock, Ruler, MapPin, ChevronLeft, AlertTriangle, Calendar, Compass, Flag, Signpost, ShieldAlert, Map as MapIcon } from "lucide-react";
import { useMemo } from "react";
import { useApp } from "../lib/store";
import { tx } from "../lib/format";
import { useHikingRoute } from "../lib/hooks";
import { Link } from "../lib/router";
import { googleMapsEmbedUrl, googleMapsDirectionsUrl } from "../lib/gmaps";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";
import { TourBookingSection } from "../components/TourBookingSection";

const SITE_URL = "https://discovermyromania.ro";

const HIKING_IMAGES: Record<string, string> = {
  fagaras: "/images/carpathians.jpg",
  karst: "/images/bicaz-gorge.jpg",
  bucegi: "/images/bucegi-mountains.jpg",
  retezat: "/images/retezat.jpg",
  ceahlau: "/images/carpathians.jpg",
};

const DIFFICULTY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  easy:     { bg: "bg-emerald-100", text: "text-emerald-700", label: "Easy" },
  moderate: { bg: "bg-amber-100",   text: "text-amber-700",   label: "Moderate" },
  hard:     { bg: "bg-orange-100",  text: "text-orange-700",  label: "Hard" },
  expert:   { bg: "bg-red-100",     text: "text-red-700",     label: "Expert" },
};

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
      <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">{icon}</div>
      <p className="text-base font-bold text-slate-900 sm:text-lg">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 px-4 py-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-800">{value}</p>
      </div>
    </div>
  );
}

export function RouteDetailPage({ slug }: { slug: string }) {
  const { lang } = useApp();
  const [route, loading, error] = useHikingRoute(slug);

  const routeName = route ? tx(route.name, lang) : "";
  const seoMetadata = useMemo<SEOMetadata>(() => {
    if (!route) return { title: "", description: "" };
    const img = HIKING_IMAGES[route.image_theme] ?? "/images/carpathians.jpg";
    return {
      title: `${routeName} | Hiking Route in Romania — ${route.difficulty} | ${route.distance_km ?? "?"} km`,
      description: (tx(route.short_desc, lang) || tx(route.description, lang) || `Hike the ${routeName} trail in ${route.region}, Romania.`).slice(0, 160),
      image: img,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Routes", path: "/routes/" },
        { name: routeName, path: `/route/${slug}/` },
      ],
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        name: routeName,
        description: tx(route.description, lang) || tx(route.short_desc, lang),
        url: `https://discovermyromania.ro/route/${slug}/`,
        image: `${SITE_URL}${img}`,
        touristType: "Hiking",
        difficulty: route.difficulty,
        distance: route.distance_km ? { "@type": "QuantitativeValue", value: route.distance_km, unitCode: "KMT" } : undefined,
        duration: route.duration_h ? `PT${route.duration_h}H` : undefined,
        location: { "@type": "Place", name: route.region, address: { "@type": "PostalAddress", addressCountry: "RO", addressRegion: route.region } },
      },
    };
  }, [route, routeName, lang, slug]);

  usePageSEO(seoMetadata);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 pt-16">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-80 rounded-2xl bg-slate-200 animate-pulse" />
          <div className="mt-6 space-y-4">
            <div className="h-8 w-2/3 rounded-lg bg-slate-200 animate-pulse" />
            <div className="h-4 w-full rounded-lg bg-slate-200 animate-pulse" />
            <div className="h-4 w-3/4 rounded-lg bg-slate-200 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !route) {
    return (
      <div className="min-h-screen bg-slate-50 pt-16">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 text-sm text-red-700">{error ?? "Route not found."}</p>
            <Link to={{ name: "routes" }}
              className="mt-5 rounded-full bg-slate-800 px-5 py-2 text-sm font-medium text-white hover:bg-slate-700 transition-colors">
              Back to Routes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const diff = DIFFICULTY_COLORS[route.difficulty] ?? DIFFICULTY_COLORS.moderate;
  const image = HIKING_IMAGES[route.image_theme] ?? "/images/carpathians.jpg";

  const startCoords = route.start_lat && route.start_lng ? `${route.start_lat},${route.start_lng}` : null;
  const endCoords = route.end_lat && route.end_lng ? `${route.end_lat},${route.end_lng}` : null;
  const mapQuery = startCoords ?? tx(route.start_point, lang);
  const mapEmbedUrl = googleMapsEmbedUrl({ q: mapQuery, zoom: 12 });
  const directionsUrl = startCoords && endCoords
    ? googleMapsDirectionsUrl(startCoords, endCoords)
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative h-80 overflow-hidden sm:h-96">
        <img src={image} alt={`${tx(route.name, lang)} hiking trail in the Romanian Carpathians`} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
        <div className="absolute inset-x-0 top-0 z-10 pt-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link to={{ name: "routes" }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-4 py-2 text-sm font-medium text-white hover:bg-white/25 transition-all">
              <ChevronLeft className="h-4 w-4" /> All Routes
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10 pb-6">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${diff.bg} ${diff.text}`}>{diff.label}</span>
              <span className="flex items-center gap-1 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium text-white capitalize">
                <MapPin className="h-3 w-3" /> {route.region}
              </span>
            </div>
            <h1 className="display text-3xl font-semibold text-white tracking-tight sm:text-4xl">
              {tx(route.name, lang)}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats bar */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard icon={<Ruler className="h-5 w-5 text-emerald-600" />} value={route.distance_km ? `${route.distance_km} km` : "–"} label="Distance" />
          <StatCard icon={<Clock className="h-5 w-5 text-emerald-600" />} value={route.duration_h ? `${route.duration_h}h` : "–"} label="Duration" />
          <StatCard icon={<Mountain className="h-5 w-5 text-emerald-600" />} value={route.max_altitude_m ? `${route.max_altitude_m}m` : "–"} label="Maximum altitude" />
          <StatCard icon={<TrendingUp className="h-5 w-5 text-emerald-600" />} value={diff.label} label="Difficulty" />
        </div>

        {/* Route description */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-slate-900">Route description</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {tx(route.description, lang) || tx(route.short_desc, lang)}
          </p>
        </div>

        {/* Trail details */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-4 py-3">
            <h2 className="text-sm font-semibold text-slate-900">Trail details</h2>
          </div>
          <div className="divide-y divide-slate-50">
            <InfoRow icon={<Compass className="h-4 w-4 text-emerald-600" />} label="Starting point" value={tx(route.start_point, lang)} />
            <InfoRow icon={<Flag className="h-4 w-4 text-emerald-600" />} label="Ending point" value={tx(route.end_point, lang)} />
            <InfoRow icon={<Signpost className="h-4 w-4 text-emerald-600" />} label="Trail marking (check locally)" value={route.trail_marking} />
            <InfoRow icon={<Ruler className="h-4 w-4 text-emerald-600" />} label="Approximate distance" value={route.distance_km ? `${route.distance_km} km` : "–"} />
            <InfoRow icon={<Clock className="h-4 w-4 text-emerald-600" />} label="Estimated duration" value={route.duration_h ? `${route.duration_h} hours` : "–"} />
            <InfoRow icon={<Mountain className="h-4 w-4 text-emerald-600" />} label="Maximum altitude" value={route.max_altitude_m ? `${route.max_altitude_m} m` : "–"} />
            <InfoRow icon={<TrendingUp className="h-4 w-4 text-emerald-600" />} label="Difficulty" value={diff.label} />
            <InfoRow icon={<Calendar className="h-4 w-4 text-emerald-600" />} label="Recommended season" value={tx(route.season, lang)} />
          </div>
        </div>

        {/* Safety information */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50">
          <div className="flex items-center gap-2 border-b border-amber-100 px-4 py-3">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <h2 className="text-sm font-semibold text-amber-900">Safety information</h2>
          </div>
          <div className="px-4 py-4">
            <p className="text-sm leading-7 text-amber-800">{tx(route.safety_info, lang)}</p>
          </div>
          <div className="border-t border-amber-100 px-4 py-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-700">General hiking tips</p>
            <ul className="space-y-1.5 text-sm text-amber-800">
              <li>Bring sturdy hiking boots, water, and weather-appropriate clothing.</li>
              <li>Check the weather forecast before departure — mountain conditions change rapidly.</li>
              <li>Carry a charged phone, a basic first-aid kit, and a trail map.</li>
              <li>Start early to allow enough daylight for the return.</li>
              <li>Stay on marked trails and respect nature.</li>
            </ul>
          </div>
        </div>

        {/* Interactive map */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500">
                <MapIcon className="h-3.5 w-3.5 text-white" />
              </span>
              <h2 className="text-sm font-semibold text-slate-900">Interactive map</h2>
            </div>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50">
              <MapPin className="h-3 w-3" /> Directions
            </a>
          </div>
          <div className="relative aspect-[4/3] w-full bg-slate-100">
            <iframe
              key={mapEmbedUrl}
              src={mapEmbedUrl}
              className="absolute inset-0 h-full w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              title="Trail map"
            />
          </div>
          <div className="border-t border-slate-100 px-4 py-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">A</span>
                {tx(route.start_point, lang)}
              </span>
              <span className="text-slate-300">→</span>
              <span className="flex items-center gap-1.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-slate-800 text-[10px] font-bold text-white">B</span>
                {tx(route.end_point, lang)}
              </span>
            </div>
          </div>
        </div>

        <TourBookingSection slug={slug} name={routeName} lang={lang} />

        <section className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">More hiking in Romania</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Compare this trail with more Carpathian Mountains routes and outdoor adventures across Romania.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              ["All hiking & cycling routes", "/routes/"],
              ["Explore Romanian destinations", "/explore/"],
              ["Travel experiences", "/experiences/"],
              ["Interactive map of Romania", "/map/"],
              ["Romanian food and wine", "/gastronomy/"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="rounded-full border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:border-emerald-600 hover:text-emerald-800">
                {label}
              </a>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to={{ name: "routes" }}
            className="flex-1 rounded-full bg-slate-800 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition-colors">
            Back to All Routes
          </Link>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer"
            className="flex-1 rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
