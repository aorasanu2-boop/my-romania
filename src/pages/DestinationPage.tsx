import { useEffect, useMemo, useState, useCallback } from "react";
import { ArrowLeft, Star, MapPin, X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { t } from "../lib/i18n";
import { tx } from "../lib/format";
import { Visual } from "../components/Visual";
import { GoogleMapsPanel } from "../components/GoogleMapsPanel";
import { usePageSEO } from "../components/SEO";
import { TourBookingSection } from "../components/TourBookingSection";
import type { SEOMetadata } from "../components/SEO";
import type { Destination, Restaurant, Hotel, EventItem, LocalProduct } from "../lib/types";

type GalleryImage = { url: string; alt: string; caption: string };

const SLUG_GALLERIES: Record<string, GalleryImage[]> = {
  "barajul-paltinu": [
    { url: "/paltinu-dam-aerial.jpg", alt: "Barajul Paltinu văzut de sus, pe râul Doftana, județul Prahova", caption: "Barajul Paltinu văzut de sus — baraj în arc de 108m pe râul Doftana (foto: Andrei Stroe, Wikimedia Commons, CC BY-SA)" },
    { url: "/paltinu-dam-2022.jpg", alt: "Barajul Paltinu în 2022, lacul de acumulare și munții împăduriți", caption: "Lacul Paltinu și barajul în 2022 — apele verzi-albastre înconjurat de păduri (foto: Wikimedia Commons, CC BY-SA)" },
    { url: "/paltinu-dam-view.jpg", alt: "Barajul Paltinu și lacul de acumulare", caption: "Barajul Paltinu și lacul de acumulare din Valea Doftanei (foto: Wikimedia Commons, CC BY-SA)" },
    { url: "/paltinu-dam-leftbank.jpg", alt: "Barajul Paltinu văzut de pe malul stâng", caption: "Barajul Paltinu văzut de pe malul stâng al râului Doftana (foto: Wikimedia Commons, CC BY-SA)" },
    { url: "/paltinu-dam-autumn.jpg", alt: "Barajul Paltinu toamna, culori de toamnă pe lac", caption: "Barajul Paltinu toamna — culori aurii pe lacul de acumulare (foto: Wikimedia Commons, CC BY-SA)" },
  ],
};

function PhotoGallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback((e: React.MouseEvent) => { e.stopPropagation(); setLightbox(i => (i === null ? i : (i - 1 + images.length) % images.length)); }, [images.length]);
  const next = useCallback((e: React.MouseEvent) => { e.stopPropagation(); setLightbox(i => (i === null ? i : (i + 1) % images.length)); }, [images.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") setLightbox(i => (i === null ? i : (i - 1 + images.length) % images.length));
      if (e.key === "ArrowRight") setLightbox(i => (i === null ? i : (i + 1) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length, close]);

  return (
    <>
      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <Camera className="h-5 w-5 text-ink-500" />
          <h3 className="text-lg font-semibold text-ink-900">Galerie foto — {name}</h3>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((img, i) => (
            <button key={i} onClick={() => setLightbox(i)} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-ink-100">
              <img src={img.url} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <p className="absolute bottom-2 left-2 right-2 text-left text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 line-clamp-2">{img.caption}</p>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90" onClick={close}>
          <button onClick={close} className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25 transition-colors" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
          <button onClick={prev} className="absolute left-4 rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25 transition-colors" aria-label="Previous">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <img src={images[lightbox].url} alt={images[lightbox].alt} className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain" onClick={e => e.stopPropagation()} />
          <button onClick={next} className="absolute right-4 rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25 transition-colors" aria-label="Next">
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-2xl px-6 text-center">
            <p className="text-sm text-white/90">{images[lightbox].caption}</p>
            <p className="mt-1 text-xs text-white/50">{lightbox + 1} / {images.length}</p>
          </div>
        </div>
      )}
    </>
  );
}

const CATEGORY_THEMES: Record<string, string> = {
  "castle": "castle", "ski-resort": "mountain", "beach": "seaside",
  "unesco": "heritage", "mountain": "mountain", "city": "city",
  "monastery": "heritage", "national-park": "forest", "cave": "forest",
  "waterfall": "forest", "dam": "forest",
};

type AnyListing = Destination | Restaurant | Hotel | EventItem | LocalProduct;

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export function DestinationPage({ slug }: { slug: string }) {
  const { lang } = useApp();
  const [item, setItem] = useState<AnyListing | null>(null);
  const [kind, setKind] = useState("");
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    setItem(null);
    (async () => {
      try {
        const url = `${SUPABASE_URL}/functions/v1/get-listings?type=destination-by-slug&slug=${encodeURIComponent(slug)}`;
        const res = await fetch(url, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ANON_KEY}`,
          },
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json = await res.json();
        const rows = json.data ?? [];
        if (rows.length > 0) {
          const row = rows[0];
          const rowKind = row._kind ?? "destination";
          delete row._kind;
          if (!active) return;
          setItem(row as AnyListing);
          setKind(rowKind);
          setLoading(false);
        } else {
          if (active) { setNotFound(true); setLoading(false); }
        }
      } catch {
        if (active) { setNotFound(true); setLoading(false); }
      }
    })();
    return () => { active = false; };
  }, [slug]);

  const name = item ? tx((item as any).name, lang) : "";
  const description = item ? tx((item as any).description, lang) : "";
  const shortDesc = item ? (tx((item as any).short_desc, lang) || description.slice(0, 150)) : "";
  const rating = item ? Number((item as any).rating ?? 0) : 0;
  const rawRegion = item ? ((item as any).region ?? "") : "";
  const region = rawRegion.charAt(0).toUpperCase() + rawRegion.slice(1);
  const hasLatLng = item && (item as any).latitude != null && (item as any).longitude != null;
  const query = hasLatLng
    ? `${(item as any).latitude},${(item as any).longitude}`
    : `${name}, ${region}, Romania`;

  const seoMetadata = useMemo<SEOMetadata>(() => {
    if (!item) return { title: "", description: "" };
    const category = (item as any).category ?? kind;
    const seoTitle = `${name} — ${category.charAt(0).toUpperCase() + category.slice(1)} in Romania | Travel Guide`;
    const seoDesc = (shortDesc || description || `Discover ${name} in Romania.`).slice(0, 160);
    const geo = hasLatLng
      ? { "@type": "GeoCoordinates", latitude: (item as any).latitude, longitude: (item as any).longitude }
      : undefined;
    return {
      title: seoTitle,
      description: seoDesc,
      image: (item as any).image_url ?? undefined,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Explore", path: "/explore/" },
        { name, path: `/destination/${slug}/` },
      ],
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        name,
        description: seoDesc,
        url: `https://discovermyromania.ro/destination/${slug}/`,
        image: (item as any).image_url ?? undefined,
        address: region ? { "@type": "PostalAddress", addressRegion: region, addressCountry: "RO" } : undefined,
        geo,
      },
    };
  }, [item, kind, name, shortDesc, description, rating, region, hasLatLng, slug]);

  usePageSEO(seoMetadata);

  if (loading) {
    return <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16"><div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-romania-red" /></div>;
  }
  if (notFound || !item) {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16 text-center">
        <div>
          <p className="text-lg text-ink-700">{t("no_results", lang)}</p>
          <Link to={{ name: "explore" }} className="mt-4 rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white">{t("nav_explore", lang)}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-50 pt-16">
      <div className="relative h-[55vh] min-h-[400px] w-full overflow-hidden">
        {(item as any).image_url ? (
          <img src={(item as any).image_url} alt={name} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <Visual themeKey={(item as any).image_theme ?? CATEGORY_THEMES[(item as any).category] ?? "slate"} className="absolute inset-0 h-full w-full" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/25 to-ink-950/40" />
        <div className="absolute inset-x-0 top-0 mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <button onClick={() => history.back()} className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium text-white backdrop-blur hover:bg-white/25">
            <ArrowLeft className="h-4 w-4" /> {t("back_to_map", lang)}
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">{kind}</span>
              {region && <span className="flex items-center gap-1 text-xs text-white/80"><MapPin className="h-3 w-3" /> {region}</span>}
            </div>
            <h1 className="display mt-3 text-4xl font-semibold leading-tight text-white sm:text-5xl tracking-tighter2">{name}</h1>
            <p className="mt-2 max-w-xl text-white/85">{shortDesc}</p>
            {rating > 0 && (
              <div className="mt-4 flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 backdrop-blur w-fit">
                <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
                <span className="text-sm font-semibold text-white">{rating.toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-ink-900">About {name}</h2>
            <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.75] text-ink-700">{description}</p>

            {SLUG_GALLERIES[slug] && <PhotoGallery images={SLUG_GALLERIES[slug]} name={name} />}

            <TourBookingSection query={name} lang={lang} />

            <section aria-labelledby="related-places-heading" className="mt-8 border-t border-ink-200 pt-6">
              <h2 id="related-places-heading" className="text-xl font-semibold text-ink-900">Explore more places in Romania</h2>
              <p className="mt-2 text-sm leading-6 text-ink-600">Continue your Romania travel guide with nearby attractions, regions and outdoor experiences.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: "Explore all Romanian destinations", route: { name: "explore" as const } },
                  { label: "Interactive map of Romania", route: { name: "map" as const } },
                  { label: "Carpathian hiking routes", route: { name: "routes" as const } },
                  { label: "Romanian travel experiences", route: { name: "experiences" as const } },
                  { label: "Romanian food and wine", route: { name: "gastronomy" as const } },
                ].map(({ label, route }) => (
                  <Link key={label} to={route} className="rounded-full border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 transition-colors hover:border-romania-blue hover:text-romania-blue">
                    {label}
                  </Link>
                ))}
              </div>
            </section>
          </div>
          <div>
            <div className="sticky top-24">
              <GoogleMapsPanel query={query} zoom={12} label={name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
