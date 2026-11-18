import { useEffect, useState } from "react";
import { Plus, LayoutDashboard, MapPin, Utensils, BedDouble, Calendar, ShoppingBag, Clock, Check } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";

interface Row {
  id: string;
  slug: string;
  approved: boolean;
  created_at: string;
  created_by: string | null;
  name: Record<string, string>;
}

interface ProfileRow {
  id: string;
  display_name: string;
  role: string;
}

export function PartnerPage() {
  const { lang, session } = useApp();
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [destinations, setDestinations] = useState<Row[]>([]);
  const [restaurants, setRestaurants] = useState<Row[]>([]);
  const [hotels, setHotels] = useState<Row[]>([]);
  const [events, setEvents] = useState<Row[]>([]);
  const [products, setProducts] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user) { setLoading(false); return; }
    (async () => {
      const uid = session.user.id;
      const [d, r, h, e, p, profileResult] = await Promise.all([
        supabase.from("destinations").select("*").eq("created_by", uid).order("created_at", { ascending: false }),
        supabase.from("restaurants").select("*").eq("created_by", uid).order("created_at", { ascending: false }),
        supabase.from("hotels").select("*").eq("created_by", uid).order("created_at", { ascending: false }),
        supabase.from("events").select("*").eq("created_by", uid).order("created_at", { ascending: false }),
        supabase.from("local_products").select("*").eq("created_by", uid).order("created_at", { ascending: false }),
        supabase.from("profiles").select("id, display_name, role").eq("id", uid).maybeSingle(),
      ]);
      setDestinations((d.data ?? []) as Row[]);
      setRestaurants((r.data ?? []) as Row[]);
      setHotels((h.data ?? []) as Row[]);
      setEvents((e.data ?? []) as Row[]);
      setProducts((p.data ?? []) as Row[]);
      setProfile((profileResult.data ?? null) as ProfileRow | null);
      setLoading(false);
    })();
  }, [session]);

  if (loading) {
    return <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16"><div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-romania-red" /></div>;
  }
  if (!session) {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16 text-center">
        <Link to={{ name: "signin" }} className="rounded-full bg-romania-red px-5 py-2 text-sm font-semibold text-white">{t("nav_signin", lang)}</Link>
      </div>
    );
  }
  if (profile && profile.role === "user") {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16 text-center">
        <div className="max-w-md rounded-2xl border border-ink-200 bg-white p-8 shadow-soft">
          <LayoutDashboard className="mx-auto h-10 w-10 text-gold-500" />
          <h1 className="display mt-4 text-xl font-semibold text-ink-900">{t("nav_partner", lang)}</h1>
          <p className="mt-2 text-sm text-ink-500">
            {t("partner_cta", lang)} — contact your administrator to upgrade your account to partner role.
          </p>
          <Link to={{ name: "account" }} className="mt-4 rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white">
            {t("nav_account", lang)}
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    { key: "destination", label: t("nav_destinations", lang), icon: MapPin, items: destinations, kind: "destination" },
    { key: "restaurant", label: t("nav_restaurants", lang), icon: Utensils, items: restaurants, kind: "restaurant" },
    { key: "hotel", label: t("nav_hotels", lang), icon: BedDouble, items: hotels, kind: "hotel" },
    { key: "event", label: t("nav_events", lang), icon: Calendar, items: events, kind: "event" },
    { key: "product", label: t("nav_products", lang), icon: ShoppingBag, items: products, kind: "product" },
  ];

  const total = destinations.length + restaurants.length + hotels.length + events.length + products.length;

  return (
    <div className="bg-ink-50 pt-16">
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-gold-900 via-gold-800 to-amber-700">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 backdrop-blur">
              <LayoutDashboard className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="display text-3xl font-semibold text-white sm:text-4xl">{t("nav_partner", lang)}</h1>
              <p className="text-white/80">{profile?.display_name ?? session.user.email} · {total} listings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* quick add */}
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {sections.map((s) => {
            return (
              <Link key={s.key} to={{ name: "partner-new", kind: s.kind }}
                className="group flex items-center gap-3 rounded-2xl border border-ink-200 bg-white p-4 text-left transition-all hover:-translate-y-1 hover:shadow-lift">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-900 text-white transition-colors group-hover:bg-romania-red">
                  <Plus className="h-5 w-5" />
                </span>
                <div><p className="text-sm font-semibold text-ink-900">{s.label}</p><p className="text-xs text-ink-500">+ new</p></div>
              </Link>
            );
          })}
        </div>

        {/* sections */}
        <div className="space-y-10">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.key}>
                <div className="mb-4 flex items-center gap-2">
                  <Icon className="h-5 w-5 text-ink-700" />
                  <h2 className="display text-xl font-semibold text-ink-900">{s.label}</h2>
                  <span className="ml-2 rounded-full bg-ink-100 px-2 py-0.5 text-xs font-semibold text-ink-600">{s.items.length}</span>
                </div>
                {s.items.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-ink-300 bg-white p-6 text-center text-sm text-ink-400">
                    No {s.label.toLowerCase()} yet. Click the "new" button above to add one.
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {s.items.map((row) => (
                      <div key={row.id} className="flex items-center justify-between rounded-xl border border-ink-200 bg-white p-4">
                        <div>
                          <p className="font-semibold text-ink-900">{row.name?.en ?? row.slug}</p>
                          <p className="text-xs text-ink-500">/{row.slug}</p>
                        </div>
                        {row.approved ? (
                          <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-[11px] font-semibold text-green-700">
                            <Check className="h-3 w-3" /> live
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-[11px] font-semibold text-amber-700">
                            <Clock className="h-3 w-3" /> pending
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
