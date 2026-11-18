export type Lang = "ro" | "en" | "de" | "fr";

export interface LocalizedText {
  ro?: string;
  en?: string;
  de?: string;
  fr?: string;
}

// ── Core tourism tables (simple English schema) ───────────────────────────────

export interface Destination {
  id: string;
  slug: string;
  name: string;
  category: string;
  county: string | null;
  region: string;
  description: string | null;
  image_url: string | null;
  latitude: number | null;
  longitude: number | null;
  rating: number;
  opening_hours: string | null;
  website_url: string | null;
  created_at: string;
}

export interface Hotel {
  id: string;
  name: string;
  destination_id: string | null;
  description: string | null;
  image_url: string | null;
  address: string | null;
  city: string | null;
  type: string | null;
  rating: number;
  booking_url: string | null;
  created_at: string;
}

export interface Restaurant {
  id: string;
  name: string;
  destination_id: string | null;
  cuisine: string | null;
  description: string | null;
  image_url: string | null;
  address: string | null;
  rating: number;
  website_url: string | null;
  created_at: string;
}

export interface Review {
  id: string;
  destination_id: string;
  user_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

// ── Standalone listing tables (other pages) ───────────────────────────────────

export interface EventItem {
  id: string; slug: string; region: string;
  name: LocalizedText; short_desc: LocalizedText; description: LocalizedText;
  location: LocalizedText; image_theme: string;
  start_date: string; end_date: string;
  approved: boolean; created_by: string | null; created_at: string;
}

export type ProductCategory = "craft" | "food" | "wine" | "souvenir";

export interface LocalProduct {
  id: string; slug: string; category: ProductCategory;
  name: LocalizedText; short_desc: LocalizedText; description: LocalizedText;
  price: number; image_theme: string; region: string;
  approved: boolean; created_by: string | null; created_at: string;
}

export interface Profile {
  id: string; email: string; display_name: string;
  role: "user" | "partner" | "admin"; preferred_language: Lang;
  avatar_url: string; bio: string; created_at: string;
}

export interface HikingRoute {
  id: string; slug: string; region: string;
  name: LocalizedText; short_desc: LocalizedText; description: LocalizedText;
  difficulty: "easy" | "moderate" | "hard" | "expert";
  distance_km: number | null; elevation_m: number | null; duration_h: number | null;
  start_lat: number | null; start_lng: number | null;
  image_theme: string; approved: boolean; created_at: string;
  start_point: LocalizedText;
  end_point: LocalizedText;
  trail_marking: string;
  max_altitude_m: number | null;
  season: LocalizedText;
  safety_info: LocalizedText;
  end_lat: number | null;
  end_lng: number | null;
}

export interface BikeRoute {
  id: string; slug: string; region: string;
  name: LocalizedText; short_desc: LocalizedText; description: LocalizedText;
  difficulty: "easy" | "moderate" | "hard" | "expert";
  distance_km: number | null; elevation_m: number | null; duration_h: number | null;
  route_type: "loop" | "one-way" | "out-back";
  start_lat: number | null; start_lng: number | null;
  image_theme: string; approved: boolean; created_at: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: { time: string; activity: string; location: string; }[];
}

export interface Itinerary {
  id: string; user_id: string | null;
  title: string; days: number;
  regions: string[]; interests: string[];
  content: ItineraryDay[];
  is_public: boolean; created_at: string;
}

export interface Favorite {
  id: string; user_id: string;
  target_type: string; target_id: string;
  created_at: string;
}

export type RegionKey =
  | "transylvania" | "moldova" | "muntenia" | "oltenia"
  | "banat" | "crisana" | "maramures" | "dobrogea";

export interface Region {
  key: RegionKey;
  name: LocalizedText;
  counties: string[];
  capital: LocalizedText;
  color: string;
  colorDark: string;
  blurb: LocalizedText;
  centroid: { lat: number; lng: number };
  path: string;
}
