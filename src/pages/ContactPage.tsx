import { useState } from "react";
import { Mail, MessageSquare, AlertCircle, Send } from "lucide-react";
import { Link } from "../lib/router";
import { supabase } from "../lib/supabase";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";

const seoMetadata: SEOMetadata = {
  title: "Contact My Romania | Get in Touch",
  description: "Contact the My Romania travel guide team with questions, feedback, corrections, or partnership inquiries.",
};

export function ContactPage() {
  usePageSEO(seoMetadata);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { error: insertError } = await supabase.from("contact_messages").insert({
      name,
      email,
      subject,
      message,
    });

    setSubmitting(false);
    if (insertError) {
      console.error("contact message submission failed", insertError);
      setError("We couldn't send your message. Please try again.");
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-950 pt-16">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 mb-4">
            <Mail className="h-3.5 w-3.5" /> Get in Touch
          </div>
          <h1 className="display text-4xl font-bold text-white tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Questions, feedback, corrections, or partnership ideas? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Contact form */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="display text-xl font-bold text-slate-900 mb-1">Send a Message</h2>
            <p className="text-sm text-slate-500 mb-6">We aim to respond within 2–3 business days.</p>

            {sent ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-green-200 bg-green-50 px-6 py-12 text-center">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-green-100">
                  <Send className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">Message Received</h3>
                <p className="mt-1 text-sm text-slate-500">Thank you for reaching out. We'll get back to you soon.</p>
                <button onClick={() => { setSent(false); setError(null); setName(""); setEmail(""); setSubject(""); setMessage(""); }}
                  className="mt-4 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">Your Name</span>
                    <input required value={name} onChange={e => setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                      placeholder="Ion Popescu" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">Email</span>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                      placeholder="you@example.com" />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">Subject</span>
                  <input required value={subject} onChange={e => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                    placeholder="How can we help?" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">Message</span>
                  <textarea required value={message} onChange={e => setMessage(e.target.value)} rows={5}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                    placeholder="Write your message..." />
                </label>
                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                <button type="submit" disabled={submitting}
                  className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 transition-colors">
                  <Send className="h-4 w-4" /> {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <MessageSquare className="h-5 w-5 text-blue-600 mb-3" />
              <h3 className="font-semibold text-slate-900">Feedback & Corrections</h3>
              <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                Spotted an error or outdated information? Let us know — we take corrections seriously.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <AlertCircle className="h-5 w-5 text-amber-600 mb-3" />
              <h3 className="font-semibold text-slate-900">Not an Official Channel</h3>
              <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                We cannot assist with visas, permits, or official government matters. For official travel information, please contact the Romanian Ministry of Tourism.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900">Other Pages</h3>
              <div className="mt-3 flex flex-col gap-2">
                <Link to={{ name: "about" }} className="text-sm text-blue-600 hover:text-blue-700">About Us</Link>
                <Link to={{ name: "editorial-policy" }} className="text-sm text-blue-600 hover:text-blue-700">Editorial Policy</Link>
                <Link to={{ name: "sources" }} className="text-sm text-blue-600 hover:text-blue-700">Sources</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
