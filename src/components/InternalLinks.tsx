import { Link, type Route } from "../lib/router";

const INTERNAL_LINKS: { label: string; route: Route }[] = [
  { label: "Explore all destinations", route: { name: "explore" } },
  { label: "Interactive map of Romania", route: { name: "map" } },
  { label: "Hiking & cycling routes", route: { name: "routes" } },
  { label: "Travel experiences", route: { name: "experiences" } },
  { label: "Romanian food & wine", route: { name: "gastronomy" } },
  { label: "Hotels in Romania", route: { name: "hotels" } },
  { label: "Restaurants in Romania", route: { name: "restaurants" } },
  { label: "Events & festivals", route: { name: "events" } },
  { label: "Romanian products", route: { name: "marketplace" } },
  { label: "Plan your trip", route: { name: "itinerary" } },
];

export function InternalLinks({ heading = "Explore more of Romania" }: { heading?: string }) {
  return (
    <section className="mt-12 border-t border-ink-200 pt-8" aria-labelledby="internal-links-heading">
      <h2 id="internal-links-heading" className="text-xl font-semibold text-ink-900">{heading}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-600">Continue exploring Romania with our curated travel guides, maps and destination pages.</p>
      <nav className="mt-4 flex flex-wrap gap-2">
        {INTERNAL_LINKS.map(({ label, route }) => (
          <Link key={label} to={route} className="rounded-full border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 transition-colors hover:border-romania-blue hover:text-romania-blue">
            {label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
