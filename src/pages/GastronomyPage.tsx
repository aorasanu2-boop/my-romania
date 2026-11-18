import { useState } from "react";
import { Utensils, Wine, ShoppingBag, Star, ArrowRight } from "lucide-react";
import { Link } from "../lib/router";
import { InternalLinks } from "../components/InternalLinks";

const DISHES = [
  {
    name: "Mămăligă",
    category: "Staple",
    region: "All Regions",
    desc: "Romania's iconic polenta, a golden cornmeal porridge that has been the cornerstone of Romanian cuisine for centuries. Served with sour cream, brânză cheese, or alongside stews.",
    img: "/mamaliga.webp",
    rating: 4.8,
  },
  {
    name: "Sarmale",
    category: "Main Course",
    region: "National",
    desc: "Cabbage rolls stuffed with minced meat, rice, and herbs, simmered slowly in tomato sauce. The quintessential Romanian celebration dish — no feast is complete without them.",
    img: "/sarmale.webp",
    rating: 4.9,
  },
  {
    name: "Ciorba de Burtă",
    category: "Soup",
    region: "Muntenia",
    desc: "Romania's beloved tripe soup, made with cow's stomach, root vegetables, cream, and a splash of vinegar. A traditional cure for hangovers and cold mornings alike.",
    img: "/ciorba-de-burta.webp",
    rating: 4.5,
  },
  {
    name: "Mici",
    category: "Grilled",
    region: "National",
    desc: "Skinless grilled minced meat rolls made from a blend of beef, pork, and lamb with garlic and spices. Romania's answer to the barbecue — served with mustard and fresh bread.",
    img: "/mici.webp",
    rating: 4.9,
  },
  {
    name: "Cozonac",
    category: "Dessert",
    region: "All Regions",
    desc: "A sweet, enriched bread loaf filled with walnuts, cocoa, and raisins. Baked at Christmas and Easter, cozonac fills Romanian homes with the aroma of vanilla and nostalgia.",
    img: "/cozonac.webp",
    rating: 4.8,
  },
  {
    name: "Papanași",
    category: "Dessert",
    region: "Moldova",
    desc: "Fried or boiled cottage cheese doughnuts served with sour cream and cherry jam. A staple of Romanian country restaurants, particularly in Moldavian cuisine.",
    img: "/papanasi.webp",
    rating: 4.7,
  },
];

const WINES = [
  {
    name: "Feteasca Neagra",
    type: "Red Wine",
    region: "Moldova, Muntenia",
    desc: "Romania's noble indigenous red variety — velvety tannins, dark fruit, and a characteristic spice that has no equivalent elsewhere in the wine world.",
    img: "/feteasca-neagra.webp",
  },
  {
    name: "Feteasca Alba",
    type: "White Wine",
    region: "Transylvania",
    desc: "The 'White Maiden' — an aromatic white wine with floral notes and citrus freshness, grown at altitude in Transylvania's cool-climate vineyards.",
    img: "/feteasca-alba.webp",
  },
  {
    name: "Tămâioasă Româneasca",
    type: "Sweet White",
    region: "Dealu Mare",
    desc: "A uniquely Romanian muscat variety, exceptionally fragrant with honeyed apricot and rose water flavors — one of Romania's most celebrated indigenous grapes.",
    img: "/tamâioasa.webp",
  },
  {
    name: "Palincă",
    type: "Spirits",
    region: "Maramureș",
    desc: "A double-distilled fruit brandy from Maramureș and Transylvania — the authentic Romanian spirit. Made from plums, apples, or pears, it reaches 50–60% alcohol.",
    img: "/palinca.webp",
  },
];

const WINE_REGIONS = [
  { name: "Dealu Mare", desc: "Romania's premier red wine country — rich Feteasca Neagra and bold Cabernet Sauvignon in the Prahova Valley foothills", color: "from-red-800 to-red-600" },
  { name: "Moldova (Cotnari)", desc: "Ancient vines and legendary sweet wines — Romania's most historic wine region, producing Grasă de Cotnari since the 15th century", color: "from-amber-700 to-amber-500" },
  { name: "Murfatlar", desc: "Black Sea sunshine and chalk soils creating powerful, generous wines — Romania's warmest and sunniest wine region", color: "from-blue-800 to-blue-600" },
  { name: "Transylvania (Târnave)", desc: "High-altitude cool-climate whites of exceptional freshness and aromatic intensity — home of the finest Feteasca Alba", color: "from-emerald-800 to-emerald-600" },
];

export function GastronomyPage() {
  const [activeTab, setActiveTab] = useState<"food" | "wine">("food");

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative overflow-hidden pt-16" style={{ background: "linear-gradient(135deg, #1c0a00 0%, #3d1400 40%, #5c2200 100%)" }}>
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <img src="/mamaliga.webp" alt="Traditional Romanian mămăligă" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-950/70" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-sm font-medium text-amber-200 mb-6">
            <Utensils className="h-4 w-4" /> Romanian Gastronomy
          </span>
          <h1 className="display text-4xl font-bold text-white tracking-tight sm:text-5xl lg:text-6xl">
            A Taste of <span className="text-amber-400">Romania</span>
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-lg text-amber-100/70">
            Discover Romania's rich culinary heritage — from hearty mountain stews and traditional dishes like sarmale and mămăligă to distinctive indigenous wines and fruit brandies from regions across the country.
          </p>
          <div className="mt-8 inline-flex rounded-2xl bg-white/10 backdrop-blur p-1 gap-1">
            {([
              { key: "food", label: "Food", icon: Utensils },
              { key: "wine", label: "Wine & Spirits", icon: Wine },
            ] as const).map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${activeTab === key ? "bg-white text-stone-900 shadow" : "text-white/80 hover:text-white"}`}>
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {activeTab === "food" && (
          <div>
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold text-slate-900">Must-Try Romanian Dishes</h2>
              <p className="mt-2 text-slate-500">The dishes that define Romanian cuisine — from grandmother's kitchen to fine dining.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DISHES.map((dish) => (
                <div key={dish.name} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="relative h-52 overflow-hidden">
                    <img src={dish.img} alt={dish.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-semibold text-white">{dish.category}</span>
                      <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 text-xs text-amber-300 backdrop-blur font-semibold">
                        <Star className="h-3 w-3 fill-current" /> {dish.rating}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{dish.name}</h3>
                      <span className="text-xs text-slate-400">{dish.region}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{dish.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Seasonal calendar */}
            <div className="mt-16 rounded-3xl bg-gradient-to-br from-stone-100 to-amber-50 p-8 border border-stone-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Seasonal Food Calendar</h2>
              <p className="text-slate-600 mb-6">Romania's cuisine follows the seasons closely — here's what to eat when.</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { season: "Spring", icon: "🌸", items: ["Lamb stew", "Wild garlic soup", "Fresh cheese", "Nettle borș"] },
                  { season: "Summer", icon: "☀️", items: ["Mici on the grill", "Fresh salads", "Iced compot", "Watermelon"] },
                  { season: "Autumn", icon: "🍂", items: ["Mushroom dishes", "New wine must", "Pumpkin soup", "Apple strudel"] },
                  { season: "Winter", icon: "❄️", items: ["Sarmale", "Cozonac", "Ciorba", "Tuica fiarta"] },
                ].map(({ season, icon, items }) => (
                  <div key={season} className="rounded-2xl bg-white p-4 shadow-sm">
                    <h3 className="font-semibold text-slate-900 mb-3">{icon} {season}</h3>
                    <ul className="space-y-1.5">
                      {items.map(item => (
                        <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Marketplace CTA */}
            <div className="mt-10">
              <Link to={{ name: "marketplace" }}
                className="group w-full rounded-2xl border border-stone-200 bg-white p-6 text-left hover:bg-stone-50 hover:border-stone-300 transition-all shadow-sm flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <ShoppingBag className="h-5 w-5 text-amber-600" />
                    <span className="font-semibold text-slate-900">Shop Romanian Products</span>
                  </div>
                  <p className="text-sm text-slate-500">Order authentic Romanian cheeses, wines, honey, and artisanal products delivered to your door.</p>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>
          </div>
        )}

        {activeTab === "wine" && (
          <div>
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold text-slate-900">Indigenous Grape Varieties</h2>
              <p className="mt-2 text-slate-500">Romania has over 60 native grape varieties found nowhere else on earth.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WINES.map((wine) => (
                <div key={wine.name} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="relative h-44 overflow-hidden">
                    <img src={wine.img} alt={wine.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <span className="rounded-full bg-purple-600/80 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur">{wine.type}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-slate-900">{wine.name}</h3>
                    <p className="text-xs text-amber-700 font-medium mt-0.5">{wine.region}</p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{wine.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Wine regions */}
            <div className="mt-14">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Wine Regions</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {WINE_REGIONS.map((r) => (
                  <div key={r.name} className={`rounded-2xl bg-gradient-to-br ${r.color} p-5`}>
                    <h3 className="font-semibold text-white">{r.name}</h3>
                    <p className="mt-2 text-xs text-white/80 leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <InternalLinks heading="Explore more of Romania" />
      </div>
    </div>
  );
}
