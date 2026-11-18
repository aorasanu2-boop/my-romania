import { BookOpen, ExternalLink, Globe, Mountain, Utensils, Map } from "lucide-react";
import { Link } from "../lib/router";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";

const seoMetadata: SEOMetadata = {
  title: "Sources & References | My Romania",
  description: "The sources and references used to compile destination guides, trail information, and cultural content on My Romania.",
};

const SOURCE_GROUPS = [
  {
    icon: Globe,
    title: "UNESCO World Heritage",
    desc: "Information about Romania's World Heritage Sites is based on the UNESCO World Heritage Centre listings.",
    links: [
      { label: "UNESCO World Heritage Centre — Romania", url: "https://whc.unesco.org/en/statesparties/RO" },
    ],
  },
  {
    icon: Mountain,
    title: "Hiking & Outdoor Routes",
    desc: "Trail information is compiled from public trail databases, regional tourism information, and community submissions. Trail conditions change — always verify locally before setting out.",
    links: [
      { label: "Muntii Nostri (Romanian mountain trails database)", url: "https://www.muntiinostri.ro" },
    ],
  },
  {
    icon: Map,
    title: "Geography & Regions",
    desc: "Regional and geographical information is drawn from publicly available reference sources and Romanian tourism literature.",
    links: [],
  },
  {
    icon: Utensils,
    title: "Food, Wine & Culture",
    desc: "Culinary and cultural descriptions are based on widely published sources about Romanian cuisine, wine regions, and traditions.",
    links: [],
  },
];

export function SourcesPage() {
  usePageSEO(seoMetadata);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-emerald-950 pt-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 mb-4">
            <BookOpen className="h-3.5 w-3.5" /> References
          </div>
          <h1 className="display text-4xl font-bold text-white tracking-tight sm:text-5xl">
            Sources & References
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            We believe in transparency. Here are the types of sources we use to compile our guides.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm mb-6">
          <p className="text-slate-600 leading-relaxed">
            My Romania is an independent travel guide. We compile information from publicly available sources, published reference works, and community submissions. We do not claim to be a primary or official source of information.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Where specific facts are stated (such as UNESCO designations or geographical details), we rely on the official sources listed below. For information that may change over time — such as trail conditions, transport schedules, or entry fees — we recommend verifying directly with the relevant provider before travelling.
          </p>
        </div>

        <div className="space-y-4">
          {SOURCE_GROUPS.map(({ icon: Icon, title, desc, links }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                  <Icon className="h-5 w-5 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">{title}</h3>
                  <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{desc}</p>
                  {links.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {links.map(({ label, url }) => (
                        <li key={url}>
                          <a href={url} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700">
                            {label} <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h3 className="font-semibold text-amber-900 text-sm">A Note on Accuracy</h3>
          <p className="mt-1.5 text-sm text-amber-800 leading-relaxed">
            Despite our best efforts, information may become outdated or contain errors. If you spot an inaccuracy, please <Link to={{ name: "contact" }} className="font-semibold text-amber-900 underline">contact us</Link> so we can correct it.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={{ name: "editorial-policy" }}
            className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            Editorial Policy
          </Link>
          <Link to={{ name: "about" }}
            className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            About Us
          </Link>
        </div>
      </div>
    </div>
  );
}
