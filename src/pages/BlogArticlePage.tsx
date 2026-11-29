import { useMemo } from "react";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Link } from "../lib/router";
import { getArticleBySlug, parseInlineLinks, type BlogBlock } from "../lib/blog";
import { useApp } from "../lib/store";
import { usePageSEO } from "../components/SEO";
import type { SEOMetadata } from "../components/SEO";
import { InternalLinks } from "../components/InternalLinks";
import type { Lang } from "../lib/types";

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "heading") {
    return <h2 className="display mt-10 mb-3 text-2xl font-bold text-slate-900 tracking-tight">{block.text}</h2>;
  }
  if (block.type === "paragraph") {
    const parts = parseInlineLinks(block.text);
    return (
      <p className="mt-4 text-[16px] leading-[1.8] text-slate-700">
        {parts.map((part, i) =>
          part.route ? (
            <Link key={i} to={part.route} className="font-semibold text-blue-600 hover:text-blue-800 hover:underline">
              {part.text}
            </Link>
          ) : (
            <span key={i}>{part.text}</span>
          )
        )}
      </p>
    );
  }
  if (block.type === "list") {
    return (
      <ol className="mt-4 space-y-3">
        {block.items.map((item, i) => {
          const parts = parseInlineLinks(item);
          return (
            <li key={i} className="flex gap-3 text-[16px] leading-[1.8] text-slate-700">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">{i + 1}</span>
              <span>
                {parts.map((part, j) =>
                  part.route ? (
                    <Link key={j} to={part.route} className="font-semibold text-blue-600 hover:text-blue-800 hover:underline">
                      {part.text}
                    </Link>
                  ) : (
                    <span key={j}>{part.text}</span>
                  )
                )}
              </span>
            </li>
          );
        })}
      </ol>
    );
  }
  return null;
}

export function BlogArticlePage({ slug }: { slug: string }) {
  const { lang } = useApp();
  const L = (txt: Record<Lang, string>) => txt[lang] || txt.en;
  const article = getArticleBySlug(slug);

  const seoMetadata = useMemo<SEOMetadata>(() => {
    if (!article) return { title: "Article Not Found | My Romania", description: "" };
    return {
      title: `${L(article.title)} (2026 Guide) | My Romania`,
      description: L(article.metaDescription),
      image: article.ogImage,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog/" },
        { name: L(article.title), path: `/blog/${article.slug}/` },
      ],
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: L(article.title),
        description: L(article.metaDescription),
        image: `https://discovermyromania.ro${article.ogImage}`,
        datePublished: article.publishedAt,
        author: { "@type": "Person", name: article.author, url: "https://discovermyromania.ro/about/" },
        publisher: { "@type": "Organization", name: "My Romania", url: "https://discovermyromania.ro" },
        mainEntityOfPage: `https://discovermyromania.ro/blog/${article.slug}/`,
      },
    };
  }, [article, lang]);
  usePageSEO(seoMetadata);

  if (!article) {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-slate-50 pt-16 text-center">
        <div>
          <p className="text-lg font-medium text-slate-700">{lang === "ro" ? "Articolul nu a fost găsit" : "Article not found"}</p>
          <Link to={{ name: "blog" }} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
            <ArrowLeft className="h-4 w-4" /> {lang === "ro" ? "Înapoi la Blog" : "Back to Blog"}
          </Link>
        </div>
      </div>
    );
  }

  const blocks = article.content[lang] || article.content.en;

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="relative h-[50vh] min-h-[360px] w-full overflow-hidden">
        <img src={article.heroImage} alt={L(article.title)} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />
        <div className="absolute inset-x-0 top-0 mx-auto max-w-3xl px-4 pt-6 sm:px-6 lg:px-8">
          <Link to={{ name: "blog" }} className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium text-white backdrop-blur hover:bg-white/25 w-fit">
            <ArrowLeft className="h-4 w-4" /> Blog
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-3xl px-4 pb-8 sm:px-6 lg:px-8">
          <span className="rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-amber-900">{L(article.category)}</span>
          <h1 className="display mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl tracking-tight">{L(article.title)}</h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-white/70">
            <span className="flex items-center gap-1.5">By {article.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {new Date(article.publishedAt).toLocaleDateString(lang === "ro" ? "ro-RO" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {article.readTime}</span>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}

        <div className="mt-12 rounded-2xl bg-slate-50 p-6 border border-slate-200">
          <p className="text-sm font-semibold text-slate-900">{lang === "ro" ? "Planifică-ți călătoria în România" : lang === "de" ? "Plane deine Rumänienreise" : lang === "fr" ? "Planifiez votre voyage en Roumanie" : "Plan your Romania trip"}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link to={{ name: "restaurants" }} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
              {lang === "ro" ? "Restaurante" : "Restaurants"}
            </Link>
            <Link to={{ name: "experiences", tab: "castles" }} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
              {lang === "ro" ? "Ghid de castele" : lang === "de" ? "Burgen-Guide" : lang === "fr" ? "Guide des châteaux" : "Castles Guide"}
            </Link>
            <Link to={{ name: "itinerary" }} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
              {lang === "ro" ? "Planificator de itinerarii" : lang === "de" ? "Reiseplaner" : lang === "fr" ? "Planificateur d'itinéraire" : "Itinerary Planner"}
            </Link>
            <Link to={{ name: "explore" }} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
              {lang === "ro" ? "Toate destinațiile" : lang === "de" ? "Alle Ziele" : lang === "fr" ? "Toutes les destinations" : "All Destinations"}
            </Link>
          </div>
        </div>
      </article>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-12">
        <InternalLinks heading={lang === "ro" ? "Explorează mai mult din România" : lang === "de" ? "Mehr von Rumänien entdecken" : lang === "fr" ? "Explorer plus de la Roumanie" : "Explore more of Romania"} />
      </div>
    </div>
  );
}
