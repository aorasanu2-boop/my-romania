import { useMemo } from "react";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { BLOG_ARTICLES } from "../lib/blog";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";
import { InternalLinks } from "../components/InternalLinks";
import type { Lang } from "../lib/types";

export function BlogListPage() {
  const { lang } = useApp();
  const L = (txt: Record<Lang, string>) => txt[lang] || txt.en;

  const seoMetadata = useMemo<SEOMetadata>(() => ({
    title: "Romania Travel Blog | Guides, Tips & Stories | My Romania",
    description: "Travel guides, tips and stories about Romania — from Brașov and Transylvania to the Black Sea coast, with practical advice for every visitor.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
    ],
  }), []);
  usePageSEO(seoMetadata);

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 mb-4">
            {lang === "ro" ? "Blog de călătorie" : lang === "de" ? "Reise-Blog" : lang === "fr" ? "Blog de voyage" : "Travel Blog"}
          </div>
          <h1 className="display text-4xl font-bold text-white sm:text-5xl tracking-tight">
            {lang === "ro" ? "Blog de călătorie despre România" : lang === "de" ? "Rumänien Reise-Blog" : lang === "fr" ? "Blog de voyage sur la Roumanie" : "Romania Travel Blog"}
          </h1>
          <p className="mt-3 text-lg text-white/75 max-w-xl">
            {lang === "ro" ? "Ghiduri, sfaturi și povești care te ajută să-ți planifici călătoria perfectă în România." : lang === "de" ? "Guides, Tipps und Geschichten für deine perfekte Rumänienreise." : lang === "fr" ? "Guides, conseils et récits pour planifier votre voyage parfait en Roumanie." : "Guides, tips and stories to help you plan the perfect Romania trip."}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8">
          {BLOG_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={{ name: "blog-article", slug: article.slug }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 sm:flex-row"
            >
              <div className="relative h-56 overflow-hidden sm:h-auto sm:w-72 shrink-0">
                <img src={article.heroImage} alt={L(article.title)} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent sm:bg-gradient-to-r" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">{L(article.category)}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(article.publishedAt).toLocaleDateString(lang === "ro" ? "ro-RO" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readTime}</span>
                </div>
                <h2 className="display mt-3 text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{L(article.title)}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">{L(article.metaDescription)}</p>
                <span className="mt-auto pt-4 flex items-center gap-1 text-sm font-semibold text-blue-600">
                  {lang === "ro" ? "Citește articolul" : lang === "de" ? "Artikel lesen" : lang === "fr" ? "Lire l'article" : "Read article"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <InternalLinks heading={lang === "ro" ? "Explorează mai mult din România" : lang === "de" ? "Mehr von Rumänien entdecken" : lang === "fr" ? "Explorer plus de la Roumanie" : "Explore more of Romania"} />
      </div>
    </div>
  );
}
