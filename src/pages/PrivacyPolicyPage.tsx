import { ShieldCheck } from "lucide-react";
import { Link } from "../lib/router";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";

const seoMetadata: SEOMetadata = {
  title: "Privacy & Cookies Policy | My Romania",
  description: "What personal data My Romania collects, why, which third-party services the site uses, and how to exercise your rights under the GDPR.",
};

const LAST_UPDATED = "29 November 2026";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "Who we are",
    body: [
      "My Romania (discovermyromania.ro) is an independent travel guide to Romania. For any question about this policy or about your data, please use our contact page.",
    ],
  },
  {
    title: "Data we collect",
    body: [
      "Contact form: your name, email address, subject and message. We use them only to reply to you.",
      "Accounts: if you create an account, we store your email address and the profile details you choose to add (display name, short bio, preferred language), plus the favourites and itineraries you save.",
      "Reviews: if you post a review, it is published with the name you choose.",
      "We do not sell your personal data and we do not use it for advertising profiles.",
    ],
  },
  {
    title: "Legal basis",
    body: [
      "We process contact messages and account data to provide the service you request (GDPR art. 6(1)(b)) and, where relevant, on the basis of our legitimate interest in running and securing the site (art. 6(1)(f)).",
    ],
  },
  {
    title: "Third-party services",
    body: [
      "Supabase stores the site content, accounts and contact messages.",
      "Netlify hosts the website and may log technical data such as IP address and browser type for security.",
      "Google Maps is embedded on some pages to show locations. When a map loads, Google may set cookies and receive your IP address.",
      "GetYourGuide provides the tour widgets and affiliate links on destination and route pages. When the widget loads or you click a link, GetYourGuide may set cookies to show tours and to credit bookings to us. See our Affiliate Disclosure.",
      "Each of these providers processes data under its own privacy policy.",
    ],
  },
  {
    title: "Cookies and local storage",
    body: [
      "The site itself uses your browser's local storage only for functional settings, such as your language and keeping you signed in.",
      "Third-party cookies may be set by Google Maps and GetYourGuide as described above. You can block or delete cookies at any time in your browser settings.",
    ],
  },
  {
    title: "How long we keep data",
    body: [
      "Contact messages are kept for as long as needed to handle your request. Account data is kept until you delete your account or ask us to delete it.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Under the GDPR you have the right to access, correct or delete your data, to restrict or object to its processing, and to data portability. To exercise these rights, contact us through the contact page.",
      "You also have the right to lodge a complaint with the Romanian data protection authority (ANSPDCP, www.dataprotection.ro).",
    ],
  },
];

export function PrivacyPolicyPage() {
  usePageSEO(seoMetadata);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 pt-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Privacy
          </div>
          <h1 className="display text-4xl font-bold tracking-tight text-white sm:text-5xl">Privacy &amp; Cookies Policy</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">What data we collect, why we collect it, and how you can control it.</p>
          <p className="mt-2 text-sm text-slate-400">Last updated: {LAST_UPDATED}</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-4 px-4 py-12 sm:px-6 lg:px-8">
        {SECTIONS.map(({ title, body }) => (
          <section key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">{title}</h2>
            {body.map((p) => (
              <p key={p} className="mt-2 text-sm leading-relaxed text-slate-600">{p}</p>
            ))}
          </section>
        ))}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-sm">
          <p>
            Questions? <Link to={{ name: "contact" }} className="font-medium text-blue-600 hover:text-blue-700">Contact us</Link> or read our{" "}
            <Link to={{ name: "affiliate-disclosure" }} className="font-medium text-blue-600 hover:text-blue-700">Affiliate Disclosure</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
