import { Mountain, Mail, Sparkles, Share2, Rss, Video } from "lucide-react";
import { Link } from "../lib/router";
import type { Route } from "../lib/router";

const FOOTER_LINKS: { section: string; links: { label: string; route: Route }[] }[] = [
  {
    section: "Discover",
    links: [
      { label: "Explore All", route: { name: "explore" } },
      { label: "Interactive Map", route: { name: "map" } },
      { label: "Experiences", route: { name: "experiences" } },
      { label: "Hotels", route: { name: "hotels" } },
      { label: "Restaurants", route: { name: "restaurants" } },
      { label: "Events", route: { name: "events" } },
      { label: "Blog", route: { name: "blog" } },
    ],
  },
  {
    section: "Activities",
    links: [
      { label: "Hiking Routes", route: { name: "routes" } },
      { label: "Cycling Routes", route: { name: "routes" } },
      { label: "Ski Resorts", route: { name: "experiences" } },
      { label: "Beaches", route: { name: "experiences" } },
      { label: "Castles", route: { name: "experiences" } },
      { label: "UNESCO Sites", route: { name: "experiences" } },
    ],
  },
  {
    section: "Culture & Food",
    links: [
      { label: "Gastronomy", route: { name: "gastronomy" } },
      { label: "Marketplace", route: { name: "marketplace" } },
      { label: "AI Itinerary", route: { name: "itinerary" } },
      { label: "Travel Tools", route: { name: "tools" } },
    ],
  },
  {
    section: "About",
    links: [
      { label: "About My Romania", route: { name: "about" } },
      { label: "Contact", route: { name: "contact" } },
      { label: "Sources", route: { name: "sources" } },
      { label: "Editorial Policy", route: { name: "editorial-policy" } },
      { label: "Affiliate Disclosure", route: { name: "affiliate-disclosure" } },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-slate-200 bg-slate-900 text-slate-400">
      <div className="pointer-events-none absolute -top-32 left-1/3 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -top-20 right-1/4 h-52 w-52 rounded-full bg-red-600/15 blur-3xl" />
      <div className="relative mx-auto max-w-screen-xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to={{ name: "home" }} className="flex items-center gap-2.5">
              <span
                className="grid h-9 w-9 place-items-center rounded-xl shadow"
                style={{ backgroundImage: "linear-gradient(135deg, #002B7F 0%, #002B7F 33%, #FCD116 33%, #FCD116 66%, #CE1126 66%)" }}
              >
                <Mountain className="h-5 w-5 text-white" strokeWidth={2.4} />
              </span>
              <span className="display text-lg font-bold text-white">
                My<span className="text-amber-400"> Romania</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              An independent travel guide to Romania — from the Carpathians to the Black Sea.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Share2, Rss, Video, Mail].map((Icon, i) => (
                <a key={i} href="/" onClick={e => e.preventDefault()}
                  className="grid h-9 w-9 place-items-center rounded-full border border-slate-700 text-slate-500 transition-colors hover:border-amber-500 hover:text-amber-400">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <Link to={{ name: "itinerary" }}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
                <Sparkles className="h-4 w-4" /> Plan My Trip
              </Link>
            </div>
          </div>

          {FOOTER_LINKS.map(({ section, links }) => (
            <div key={section}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300">{section}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map(({ label, route }) => (
                  <li key={label}>
                    <Link to={route} className="text-sm text-slate-500 transition-colors hover:text-amber-400">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 sm:flex-row">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} My Romania — Independent Travel Guide
          </p>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-8 rounded-full bg-blue-700" />
            <span className="h-2 w-8 rounded-full bg-amber-400" />
            <span className="h-2 w-8 rounded-full bg-red-600" />
          </div>
        </div>
      </div>
    </footer>
  );
}
