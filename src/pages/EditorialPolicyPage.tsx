import { BookOpen, Check, FileText, AlertCircle, Shield } from "lucide-react";
import { Link } from "../lib/router";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";

const seoMetadata: SEOMetadata = {
  title: "Editorial Policy | My Romania",
  description: "How My Romania creates, reviews, and maintains travel content. Our standards for accuracy, transparency, and corrections.",
};

const PRINCIPLES = [
  {
    icon: Check,
    title: "Accuracy First",
    desc: "We strive to provide factual information based on reliable, publicly available sources. Where we are uncertain, we indicate that. We do not fabricate statistics, awards, or designations.",
  },
  {
    icon: FileText,
    title: "Sourced Content",
    desc: "Factual claims — such as UNESCO designations, geographical facts, or historical dates — are based on the sources listed on our Sources page. We do not present ourselves as a primary authority.",
  },
  {
    icon: Shield,
    title: "Independence",
    desc: "My Romania is not affiliated with any government agency or tourism board. We take part in the GetYourGuide affiliate program, as explained in our Affiliate Disclosure; commissions do not influence our editorial content. Partner-submitted listings are clearly marked and reviewed before publication.",
  },
  {
    icon: AlertCircle,
    title: "Corrections",
    desc: "If you find an error, please contact us. We investigate all reports and correct verified inaccuracies promptly, with no minimum threshold for corrections.",
  },
];

export function EditorialPolicyPage() {
  usePageSEO(seoMetadata);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 pt-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 mb-4">
            <BookOpen className="h-3.5 w-3.5" /> Standards
          </div>
          <h1 className="display text-4xl font-bold text-white tracking-tight sm:text-5xl">
            Editorial Policy
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            How we create, review, and maintain the content on My Romania.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Principles */}
        <div className="grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 mb-3">
                <Icon className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Content types */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="display text-xl font-bold text-slate-900 mb-4">Content Types</h2>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">Editorial Content</h3>
              <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                Guides, articles, and descriptions written by our editorial team. This content is researched using the sources listed on our Sources page and is reviewed before publication.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">Partner-Submitted Listings</h3>
              <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                Tourism partners (hotels, restaurants, event organizers, local producers) can submit listings. These are reviewed by our team for completeness and appropriateness before being published. Partner listings are not editorial endorsements.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">User-Generated Content</h3>
              <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                Features such as favorites and itineraries are created by users for their own use and are not published as editorial content.
              </p>
            </div>
          </div>
        </div>

        {/* Claims policy */}
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h3 className="font-semibold text-amber-900 text-sm">Claims & Designations</h3>
          <p className="mt-1.5 text-sm text-amber-800 leading-relaxed">
            We do not claim awards, designations, or statistics unless they can be verified against a reliable source. For example, we only refer to a site as "UNESCO World Heritage" when it appears on the official UNESCO World Heritage list. We do not claim to be an official government platform or tourism board.
          </p>
        </div>

        {/* Review process */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="display text-xl font-bold text-slate-900 mb-4">Review & Updates</h2>
          <ul className="space-y-3">
            {[
              "Content is reviewed before initial publication.",
              "Partner-submitted listings go through an approval queue before going live.",
              "We periodically review published content for accuracy and freshness.",
              "Reported inaccuracies are investigated and corrected promptly.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={{ name: "sources" }}
            className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            View Sources
          </Link>
          <Link to={{ name: "contact" }}
            className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            Report an Issue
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
