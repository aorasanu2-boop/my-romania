import { useEffect, useRef, useState } from "react";
import type { Destination, Hotel, Restaurant, Review, EventItem, LocalProduct, HikingRoute, BikeRoute } from "./types";
import { countyToRegion } from "./regions";
import type { RegionKey } from "./types";
import { HIKING_ROUTES } from "./hiking-data";

export interface MapPin {
  id: string;
  slug: string;
  name: string;
  category: string;
  region: string;
  regionKey: RegionKey | null;
  lat: number;
  lng: number;
  theme: string;
  kind: "attraction" | "hotel" | "restaurant" | "event" | "product";
}

// ── Edge function fetcher ─────────────────────────────────────────────────────

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

async function fetchFromEdge<T>(type: string, params?: Record<string, string>): Promise<T[]> {
  const search = new URLSearchParams({ type, ...(params ?? {}) });
  const url = `${SUPABASE_URL}/functions/v1/get-listings?${search}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ANON_KEY}`,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed (${res.status})`);
  }
  const json = await res.json();
  return (json.data ?? []) as T[];
}

async function fetchRoutes<T>(type: "hiking" | "cycling", slug?: string): Promise<T[]> {
  const search = new URLSearchParams({ type });
  if (slug) search.set("slug", slug);
  const url = `${SUPABASE_URL}/functions/v1/get-routes?${search}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ANON_KEY}`,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed (${res.status})`);
  }
  const json = await res.json();
  return (json.data ?? []) as T[];
}

// ── Generic query hook ────────────────────────────────────────────────────────

function useQuery<T>(table: string, fn: () => Promise<T[]>): [T[] | null, boolean, string | null] {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fnRef.current()
      .then((rows) => {
        if (!cancelled) { setData(rows); setLoading(false); }
      })
      .catch((err) => {
        console.error(`[edge:${table}]`, err);
        if (!cancelled) {
          setData([]);
          setLoading(false);
          setError(err?.message ?? "Connection failed. Please try again.");
        }
      });
    return () => { cancelled = true; };
  }, [table]); // eslint-disable-line react-hooks/exhaustive-deps
  return [data, loading, error];
}

// ── Destinations ──────────────────────────────────────────────────────────────

export function useDestinations(): [Destination[] | null, boolean, string | null] {
  return useQuery<Destination>("destinations", () => fetchFromEdge<Destination>("destinations"));
}

export function useDestinationsByCategory(category: string): [Destination[] | null, boolean, string | null] {
  return useQuery<Destination>(`destinations:${category}`, () =>
    fetchFromEdge<Destination>("destinations-by-category", { category }),
  );
}

// ── Hotels & Restaurants ─────────────────────────────────────────────────────

export function useHotels(): [Hotel[] | null, boolean, string | null] {
  return useQuery<Hotel>("hotels", () => fetchFromEdge<Hotel>("hotels"));
}

export function useRestaurants(): [Restaurant[] | null, boolean, string | null] {
  return useQuery<Restaurant>("restaurants", () => fetchFromEdge<Restaurant>("restaurants"));
}

export function useHotelsByDestination(destinationId: string): [Hotel[] | null, boolean] {
  const [data, loading] = useQuery<Hotel>(`hotels:${destinationId}`, () =>
    fetchFromEdge<Hotel>("hotels-by-destination", { destination_id: destinationId }),
  );
  return [data, loading];
}

export function useRestaurantsByDestination(destinationId: string): [Restaurant[] | null, boolean] {
  const [data, loading] = useQuery<Restaurant>(`restaurants:${destinationId}`, () =>
    fetchFromEdge<Restaurant>("restaurants-by-destination", { destination_id: destinationId }),
  );
  return [data, loading];
}

// ── Reviews ───────────────────────────────────────────────────────────────────

export function useReviews(destinationId: string): [Review[] | null, boolean] {
  const [data, loading] = useQuery<Review>(`reviews:${destinationId}`, () =>
    fetchFromEdge<Review>("reviews", { destination_id: destinationId }),
  );
  return [data, loading];
}

// ── Other content ─────────────────────────────────────────────────────────────

export function useEvents(): [EventItem[] | null, boolean, string | null] {
  const [data, loading, error] = useQuery<EventItem>("events", () => fetchFromEdge<EventItem>("events"));
  // Hide events that have already ended.
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = data ? data.filter((e) => (e.end_date ?? e.start_date) >= today) : data;
  return [upcoming, loading, error];
}

export function useProducts(): [LocalProduct[] | null, boolean, string | null] {
  const [data, loading, error] = useQuery<LocalProduct>("local_products", () => fetchFromEdge<LocalProduct>("products"));
  return [data, loading, error];
}

export function useHikingRoutes(): [HikingRoute[] | null, boolean, string | null] {
  return [HIKING_ROUTES, false, null];
}

export function useBikeRoutes(): [BikeRoute[] | null, boolean, string | null] {
  const [data, loading, error] = useQuery<BikeRoute>("bike_routes", () => fetchRoutes<BikeRoute>("cycling"));
  return [data, loading, error];
}

export function useHikingRoute(slug: string): [HikingRoute | null, boolean, string | null] {
  const route = HIKING_ROUTES.find((r) => r.slug === slug) ?? null;
  return [route, false, route ? null : "Route not found."];
}

// ── AllData for MapPage / RegionDrawer ────────────────────────────────────────

export interface AllData {
  destinations: Destination[];
  restaurants: Restaurant[];
  hotels: Hotel[];
  events: EventItem[];
  products: LocalProduct[];
}

export function useAllListings(): [AllData | null, boolean] {
  const [dests, ld] = useDestinations();
  const [rests, lr] = useRestaurants();
  const [hots, lh] = useHotels();
  const [evts, le] = useEvents();
  const [prods, lp] = useProducts();
  const loading = ld || lr || lh || le || lp;
  if (!dests || !rests || !hots || !evts || !prods) return [null, loading];
  return [{ destinations: dests, restaurants: rests, hotels: hots, events: evts, products: prods }, loading];
}

export function toPins(data: AllData | null): MapPin[] {
  if (!data) return [];
  const pins: MapPin[] = [];
  for (const d of data.destinations) {
    if (d.latitude == null || d.longitude == null) continue;
    pins.push({
      id: d.id, slug: d.slug, name: d.name,
      category: d.category, region: d.region, regionKey: countyToRegion(d.region),
      lat: d.latitude, lng: d.longitude, theme: d.category, kind: "attraction",
    });
  }
  return pins;
}
