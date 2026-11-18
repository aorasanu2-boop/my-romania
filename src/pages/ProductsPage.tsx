import { ShoppingBag } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { ProductCard } from "../components/Cards";
import { useProducts } from "../lib/hooks";
import { InternalLinks } from "../components/InternalLinks";

export function ProductsPage() {
  const { lang } = useApp();
  const [data, loading, error] = useProducts();
  return (
    <div className="bg-ink-50 pt-16">
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-gold-800 via-gold-700 to-gold-500">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-300/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 backdrop-blur">
              <ShoppingBag className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="display text-3xl font-semibold text-white sm:text-4xl">{t("nav_products", lang)}</h1>
              <p className="text-white/85">{t("footer_tagline", lang)}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="sr-only">Romanian local products, food, wine and crafts</h2>
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-ink-200 bg-white">
                <div className="aspect-square animate-pulse bg-ink-100" />
                <div className="space-y-2 p-4"><div className="h-4 w-3/4 animate-pulse rounded bg-ink-100" /></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center text-sm text-red-700">Unable to load products: {error}</div>
        ) : data && data.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {data.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="py-20 text-center text-ink-500">No products found.</div>
        )}
        <InternalLinks heading="Explore more of Romania" />
      </div>
    </div>
  );
}
