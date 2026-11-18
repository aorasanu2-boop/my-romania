import { Handshake, Ticket, Scale } from "lucide-react";
import { Link } from "../lib/router";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";

const seoMetadata: SEOMetadata = {
  title: "Affiliate Disclosure | My Romania",
  description: "How My Romania earns commission through GetYourGuide affiliate links and widgets, and how that affects the content on this site.",
};

const POINTS = [
  {
    icon: Ticket,
    title: "Tour and activity links",
    desc: "Destination and hiking route pages include tours and activities from GetYourGuide. Some of these widgets and links are affiliate links. If you book through them, we may receive a commission at no extra cost to you.",
  },
  {
    icon: Handshake,
    title: "Our partner program",
    desc: "My Romania takes part in the GetYourGuide affiliate program. Our links are tagged with our partner ID so that bookings made through them are credited to us.",
  },
  {
    icon: Scale,
    title: "Independent content",
    desc: "Commissions never change the places we recommend, our descriptions, or our ratings. Our editorial decisions are made independently, as described in our Editorial Policy.",
  },
];

export function AffiliateDisclosurePage() {
  usePageSEO(seoMetadata);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 pt-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300">
            <Handshake className="h-3.5 w-3.5" /> Transparency
          </div>
          <h1 className="display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Affiliate Disclosure
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            We may earn a commission if you book through the links on this site, at no extra cost to you.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {POINTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                <Icon className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="font-semibold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-sm">
          <p>
            Questions about these links? Read our <Link to={{ name: "editorial-policy" }} className="font-medium text-blue-600 hover:text-blue-700">Editorial Policy</Link> or{" "}
            <Link to={{ name: "contact" }} className="font-medium text-blue-600 hover:text-blue-700">contact us</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
