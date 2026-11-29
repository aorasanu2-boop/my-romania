import { useEffect, useState, useRef } from "react";
import { Mountain, Menu, X, Globe, ChevronDown, Sparkles, Map, Compass, Utensils, Wrench, ChevronRight, LogIn, LogOut, Heart } from "lucide-react";
import { useApp } from "../lib/store";
import { useRoute, Link } from "../lib/router";
import { LANGUAGES, t } from "../lib/i18n";
import { supabase } from "../lib/supabase";
import type { Lang } from "../lib/types";
import type { Route } from "../lib/router";

interface NavGroup {
  label: string;
  icon: React.FC<{ className?: string }>;
  items: { label: string; desc: string; route: Route; icon: React.FC<{ className?: string }> }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Discover",
    icon: Compass,
    items: [
      { label: "Explore", desc: "Browse all destinations", route: { name: "explore" }, icon: Compass },
      { label: "Interactive Map", desc: "All 8 regions mapped", route: { name: "map" }, icon: Map },
      { label: "Experiences", desc: "Castles, beaches, ski & UNESCO", route: { name: "experiences" }, icon: Mountain },
      { label: "Blog", desc: "Guides, tips & stories", route: { name: "blog" }, icon: Compass },
    ],
  },
  {
    label: "Activities",
    icon: Mountain,
    items: [
      { label: "Hiking & Cycling", desc: "Trails for every level", route: { name: "routes" }, icon: Mountain },
      { label: "Trip Planner", desc: "Personalized trip planner", route: { name: "itinerary" }, icon: Sparkles },
      { label: "Events", desc: "Festivals & cultural events", route: { name: "events" }, icon: ChevronRight },
    ],
  },
  {
    label: "Food & Culture",
    icon: Utensils,
    items: [
      { label: "Gastronomy", desc: "Romanian cuisine & wines", route: { name: "gastronomy" }, icon: Utensils },
      { label: "Marketplace", desc: "Local & artisanal products", route: { name: "marketplace" }, icon: ChevronRight },
      { label: "Hotels", desc: "Curated accommodations", route: { name: "hotels" }, icon: ChevronRight },
    ],
  },
  {
    label: "Travel Tools",
    icon: Wrench,
    items: [
      { label: "Travel Tools", desc: "Currency, transport, emergency", route: { name: "tools" }, icon: Wrench },
      { label: "Restaurants", desc: "Dining across Romania", route: { name: "restaurants" }, icon: Utensils },
    ],
  },
];

export function Header() {
  const { lang, setLang, session } = useApp();
  const route = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setActiveGroup(null); }, [route]);

  const isHome = route.name === "home";
  const onDark = isHome && !scrolled;

  const openGroup = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveGroup(label);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveGroup(null), 150);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const textBase = onDark ? "text-white/90 hover:text-white" : "text-slate-700 hover:text-slate-900";
  const logoText = onDark ? "text-white" : "text-slate-900";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-400 ${
        scrolled || !isHome
          ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
          : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-screen-xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to={{ name: "home" }} className="group flex items-center gap-2.5 shrink-0">
          <span
            className="grid h-9 w-9 place-items-center rounded-xl shadow"
            style={{ backgroundImage: "linear-gradient(135deg, #002B7F 0%, #002B7F 33%, #FCD116 33%, #FCD116 66%, #CE1126 66%)" }}
          >
            <Mountain className="h-5 w-5 text-white drop-shadow" strokeWidth={2.4} />
          </span>
          <span className={`display text-lg font-bold tracking-tight ${logoText}`}>
            My<span className="text-amber-500"> Romania</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="ml-4 hidden items-center gap-0.5 lg:flex">
          <Link
            to={{ name: "home" }}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
              route.name === "home"
                ? onDark ? "bg-white/15 text-white" : "bg-slate-100 text-slate-900"
                : textBase
            }`}
          >
            {t("nav_home", lang)}
          </Link>

          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="relative"
              onMouseEnter={() => openGroup(group.label)}
              onMouseLeave={scheduleClose}
            >
              <button
                className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${textBase}`}
              >
                {group.label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${activeGroup === group.label ? "rotate-180" : ""}`} />
              </button>

              {activeGroup === group.label && (
                <div
                  ref={megaRef}
                  onMouseEnter={() => { if (closeTimer.current) clearTimeout(closeTimer.current); }}
                  onMouseLeave={scheduleClose}
                  className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden animate-fade-in"
                >
                  {group.items.map(({ label, desc, route: r, icon: Icon }) => (
                    <Link
                      key={label}
                      to={r}
                      onClick={() => setActiveGroup(null)}
                      className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 group-hover:bg-blue-50 transition-colors mt-0.5">
                        <Icon className="h-4 w-4 text-slate-600 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{label}</p>
                        <p className="text-xs text-slate-400">{desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-1.5">
          {/* Language picker */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(v => !v)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${onDark ? "text-white/90 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`}
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline uppercase text-xs">{lang}</span>
              <ChevronDown className="h-3 w-3 opacity-60" />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                {LANGUAGES.map(l => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code as Lang); setLangOpen(false); }}
                    className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-sm transition-colors ${l.code === lang ? "bg-slate-50 font-semibold text-slate-900" : "text-slate-700 hover:bg-slate-50"}`}
                  >
                    <span className="text-base">{l.flag}</span> {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Auth */}
          {session ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <Link to={{ name: "marketplace" }}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${onDark ? "text-white/90 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`}>
                <Heart className="h-4 w-4" />
              </Link>
              <button onClick={signOut}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${onDark ? "text-white/80 hover:bg-white/10 border border-white/25" : "text-slate-600 hover:bg-slate-100 border border-slate-200"}`}>
                <LogOut className="h-3.5 w-3.5" />
                {t("sign_out", lang)}
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5">
              <Link to={{ name: "marketplace" }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  onDark
                    ? "border border-white/25 bg-white/10 text-white hover:bg-white/20"
                    : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}>
                {t("sign_in", lang)}
              </Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className={`grid h-9 w-9 place-items-center rounded-full transition-all lg:hidden ${onDark ? "text-white hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"}`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden max-h-[80vh] overflow-y-auto">
          <nav className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 space-y-1">
            <Link to={{ name: "home" }} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Mountain className="h-4 w-4" /> Home
            </Link>
            {NAV_GROUPS.flatMap(g => g.items).map(({ label, route: r, icon: Icon }) => (
              <Link key={label} to={r} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <Icon className="h-4 w-4 text-slate-400" /> {label}
              </Link>
            ))}
            <div className="border-t border-slate-100 pt-3 mt-3">
              {session ? (
                <button onClick={signOut} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50">
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              ) : (
                <Link to={{ name: "marketplace" }} className="flex w-full items-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white">
                  <LogIn className="h-4 w-4" /> Sign in
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
