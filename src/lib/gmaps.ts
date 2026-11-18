/**
 * Keyless Google Maps embed. The iframe form `maps.google.com/maps?q=...&output=embed`
 * renders a real interactive Google Map (pan, zoom, street view ball) with NO API key
 * required — perfect when Google Maps JS API credentials aren't configured.
 */
export function googleMapsEmbedUrl(opts: {
  q: string;
  zoom?: number;
  maptype?: "m" | "k" | "h" | "p";
}): string {
  const { q, zoom = 10, maptype = "m" } = opts;
  const encoded = encodeURIComponent(q);
  return `https://maps.google.com/maps?q=${encoded}&z=${zoom}&t=${maptype}&output=embed`;
}

export function googleMapsDirectionsUrl(from: string, to: string): string {
  return `https://www.google.com/maps/dir/${encodeURIComponent(from)}/${encodeURIComponent(to)}`;
}

export function googleMapsPlaceUrl(q: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function googleMapsRouteUrl(stops: string[]): string {
  if (stops.length < 2) return googleMapsPlaceUrl(stops[0] ?? "Romania");
  const path = stops.map((s) => encodeURIComponent(s)).join("/");
  return `https://www.google.com/maps/dir/${path}`;
}
