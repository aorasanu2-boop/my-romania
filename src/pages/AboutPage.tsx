import { Mountain, Heart, Map, Sparkles, BookOpen, Globe } from "lucide-react";
import { Link } from "../lib/router";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";

const seoMetadata: SEOMetadata = {
  title: "About My Romania | Independent Travel Guide",
  description: "Learn about My Romania, an independent travel guide helping visitors discover Romanian destinations, culture, cuisine, and outdoor experiences.",
};

export function AboutPage() {
  usePageSEO(seoMetadata);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 mb-4">
            <Mountain className="h-3.5 w-3.5" /> About Us
          </div>
          <h1 className="display text-4xl font-bold text-white tracking-tight sm:text-5xl">
            About My Romania
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            An independent travel guide dedicated to helping visitors discover the destinations, culture, and outdoor experiences of Romania.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* What we are */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="display text-2xl font-bold text-slate-900 mb-4">What We Are</h2>
          <p className="text-slate-600 leading-relaxed">
            My Romania is an independent travel guide. We are not a government agency, tourism board, or official representative of Romania. It was founded and is run by Adrian-Nicolae Orășanu, a Romania enthusiast who wants to make it easier for people to explore this beautiful country.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Our guides cover destinations across all of Romania's historic regions — from the Carpathian Mountains and Transylvanian castles to the Danube Delta and the Black Sea coast. We also feature practical travel tools, hiking and cycling routes, and a marketplace for local products.
          </p>
        </div>

        {/* What we do */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { icon: Map, title: "Destination Guides", desc: "Detailed guides to castles, mountains, beaches, cities, and natural landmarks across Romania." },
            { icon: Mountain, title: "Outdoor Routes", desc: "Hiking and cycling routes with trail details, difficulty ratings, and safety information." },
            { icon: BookOpen, title: "Culture & Food", desc: "Articles on Romanian cuisine, wine regions, traditions, and cultural heritage." },
            { icon: Sparkles, title: "Trip Planning", desc: "A trip planner that suggests a day-by-day itinerary based on the regions and interests you choose." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 mb-3">
                <Icon className="h-5 w-5 text-amber-600" />
              </div>
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Our values */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="display text-2xl font-bold text-slate-900 mb-4">Our Values</h2>
          <ul className="space-y-3">
            {[
              "Accuracy: We strive to provide factual, well-sourced information. When we are unsure, we say so. See our Editorial Policy for details.",
              "Independence: We are not affiliated with any government body or tourism board. We earn commission through GetYourGuide affiliate links (see our Affiliate Disclosure), but this never changes what we write.",
              "Transparency: We list our sources and clearly distinguish editorial content from partner-submitted listings.",
              "Community: Tourism partners can submit destinations and experiences, which are reviewed before publication.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600">
                <Heart className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-start gap-3">
            <Globe className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <h3 className="font-semibold text-amber-900 text-sm">Important Notice</h3>
              <p className="mt-1 text-sm text-amber-800 leading-relaxed">
                My Romania is an independent travel guide, not an official government or tourism board website. For official information about travel to Romania, please visit the official website of the Romanian Ministry of Tourism or the national tourism board.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={{ name: "contact" }}
            className="flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors">
            Contact Us
          </Link>
          <Link to={{ name: "editorial-policy" }}
            className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            Editorial Policy
          </Link>
          <Link to={{ name: "sources" }}
            className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            Sources
          </Link>
        </div>
      </div>
    </div>
  );
}
