import { useEffect, useState } from "react";
import { Shield, Check, X, Clock, Trash2, Users, MapPin, Utensils, BedDouble, Calendar, ShoppingBag } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";

interface AdminRow {
  id: string;
  slug: string;
  approved: boolean;
  created_by: string | null;
  name: Record<string, string>;
}

interface ProfileRow {
  id: string;
  email: string;
  display_name: string;
  role: string;
  created_at: string;
}

export function AdminPage() {
  const { lang, session } = useApp();
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [tab, setTab] = useState<"pending" | "all" | "users">("pending");
  const [destinations, setDestinations] = useState<AdminRow[]>([]);
  const [restaurants, setRestaurants] = useState<AdminRow[]>([]);
  const [hotels, setHotels] = useState<AdminRow[]>([]);
  const [events, setEvents] = useState<AdminRow[]>([]);
  const [products, setProducts] = useState<AdminRow[]>([]);
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user) { setLoading(false); return; }
    (async () => {
      const [d, r, h, e, p, u] = await Promise.all([
        supabase.from("destinations").select("*").order("created_at", { ascending: false }),
        supabase.from("restaurants").select("*").order("created_at", { ascending: false }),
        supabase.from("hotels").select("*").order("created_at", { ascending: false }),
        supabase.from("events").select("*").order("created_at", { ascending: false }),
        supabase.from("local_products").select("*").order("created_at", { ascending: false }),
        supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      ]);
      setDestinations((d.data ?? []) as AdminRow[]);
      setRestaurants((r.data ?? []) as AdminRow[]);
      setHotels((h.data ?? []) as Row[]);
      setEvents((e.data ?? []) as AdminRow[]);
      setProducts((p.data ?? []) as AdminRow[]);
      const loadedProfiles = (u.data ?? []) as ProfileRow[];
      setProfiles(loadedProfiles);
      setProfile(loadedProfiles.find((p) => p.id === session.user.id) ?? null);
      setLoading(false);
    })();
  }, [session]);

  if (loading) {
    return <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16"><div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-romania-red" /></div>;
  }
  if (!session || !profile || profile.role !== "admin") {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16 text-center">
        <div className="max-w-md rounded-2xl border border-ink-200 bg-white p-8 shadow-soft">
          <Shield className="mx-auto h-10 w-10 text-romania-blue" />
          <h1 className="display mt-4 text-xl font-semibold text-ink-900">{t("nav_admin", lang)}</h1>
          <p className="mt-2 text-sm text-ink-500">Admin access required. Your account role: {profile?.role ?? "guest"}.</p>
          <Link to={{ name: "home" }} className="mt-4 rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white">{t("nav_home", lang)}</Link>
        </div>
      </div>
    );
  }

  const tables: { key: string; label: string; icon: any; rows: AdminRow[]; table: string }[] = [
    { key: "destination", label: t("nav_destinations", lang), icon: MapPin, rows: destinations, table: "destinations" },
    { key: "restaurant", label: t("nav_restaurants", lang), icon: Utensils, rows: restaurants, table: "restaurants" },
    { key: "hotel", label: t("nav_hotels", lang), icon: BedDouble, rows: hotels, table: "hotels" },
    { key: "event", label: t("nav_events", lang), icon: Calendar, rows: events, table: "events" },
    { key: "product", label: t("nav_products", lang), icon: ShoppingBag, rows: products, table: "local_products" },
  ];

  const allRows = tables.flatMap((t) => t.rows.map((r) => ({ ...r, table: t.table, kind: t.key, label: t.label, icon: t.icon })));
  const pendingRows = allRows.filter((r) => !r.approved);

  const setApproved = async (row: typeof allRows[number], value: boolean) => {
    await supabase.from(row.table).update({ approved: value }).eq("id", row.id);
    const refresh = async () => {
      const { data } = await supabase.from(row.table).select("*").order("created_at", { ascending: false });
      const set: Record<string, (r: AdminRow[]) => void> = {
        destinations: setDestinations, restaurants: setRestaurants, hotels: setHotels, events: setEvents, local_products: setProducts,
      };
      (set[row.table] as any)?.((data ?? []) as AdminRow[]);
    };
    refresh();
  };

  const remove = async (row: typeof allRows[number]) => {
    if (!confirm("Delete this listing?")) return;
    await supabase.from(row.table).delete().eq("id", row.id);
    const { data } = await supabase.from(row.table).select("*").order("created_at", { ascending: false });
    const set: Record<string, (r: AdminRow[]) => void> = {
      destinations: setDestinations, restaurants: setRestaurants, hotels: setHotels, events: setEvents, local_products: setProducts,
    };
    (set[row.table] as any)?.((data ?? []) as AdminRow[]);
  };

  const setRole = async (p: ProfileRow, role: string) => {
    await supabase.from("profiles").update({ role }).eq("id", p.id);
    setProfiles((ps) => ps.map((x) => x.id === p.id ? { ...x, role } : x));
  };

  const shownRows = tab === "pending" ? pendingRows : tab === "all" ? allRows : [];

  return (
    <div className="bg-ink-50 pt-16">
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-romania-blue via-blue-900 to-ink-950">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-romania-yellow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 backdrop-blur">
              <Shield className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="display text-3xl font-semibold text-white sm:text-4xl">{t("nav_admin", lang)}</h1>
              <p className="text-white/80">{pendingRows.length} pending · {profiles.length} users · {allRows.length} listings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* stats */}
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          <StatCard icon={Clock} label="Pending" value={pendingRows.length} color="amber" />
          <StatCard icon={Check} label="Approved" value={allRows.length - pendingRows.length} color="green" />
          <StatCard icon={Users} label="Users" value={profiles.length} color="blue" />
        </div>

        {/* tabs */}
        <div className="mb-6 flex gap-2 border-b border-ink-200">
          {([
            { key: "pending", label: `Pending (${pendingRows.length})` },
            { key: "all", label: `All listings (${allRows.length})` },
            { key: "users", label: `Users (${profiles.length})` },
          ] as const).map((tb) => (
            <button key={tb.key} onClick={() => setTab(tb.key)}
              className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${tab === tb.key ? "border-romania-red text-ink-900" : "border-transparent text-ink-500 hover:text-ink-800"}`}>
              {tb.label}
            </button>
          ))}
        </div>

        {tab !== "users" ? (
          shownRows.length === 0 ? (
            <div className="rounded-xl border border-dashed border-ink-300 bg-white p-12 text-center text-sm text-ink-400">
              {tab === "pending" ? "No pending items. All clear!" : "No listings."}
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
              <table className="w-full">
                <thead className="border-b border-ink-200 bg-ink-50 text-left text-xs uppercase tracking-wide text-ink-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Slug</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100 text-sm">
                  {shownRows.map((row) => {
                    const Icon = row.icon;
                    return (
                      <tr key={row.id} className="hover:bg-ink-50">
                        <td className="px-4 py-3"><span className="flex items-center gap-1.5 text-ink-600"><Icon className="h-4 w-4" /> {row.kind}</span></td>
                        <td className="px-4 py-3 font-medium text-ink-900">{row.name?.en ?? row.slug}</td>
                        <td className="px-4 py-3 text-ink-500">{row.slug}</td>
                        <td className="px-4 py-3">
                          {row.approved
                            ? <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-semibold text-green-700"><Check className="h-3 w-3" /> live</span>
                            : <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700"><Clock className="h-3 w-3" /> pending</span>}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1.5">
                            {!row.approved && (
                              <button onClick={() => setApproved(row, true)} title="Approve" className="grid h-8 w-8 place-items-center rounded-lg bg-green-100 text-green-700 hover:bg-green-200">
                                <Check className="h-4 w-4" />
                              </button>
                            )}
                            {row.approved && (
                              <button onClick={() => setApproved(row, false)} title="Unpublish" className="grid h-8 w-8 place-items-center rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200">
                                <X className="h-4 w-4" />
                              </button>
                            )}
                            <button onClick={() => remove(row)} title="Delete" className="grid h-8 w-8 place-items-center rounded-lg bg-red-100 text-red-700 hover:bg-red-200">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        ) : (
          <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
            <table className="w-full">
              <thead className="border-b border-ink-200 bg-ink-50 text-left text-xs uppercase tracking-wide text-ink-500">
                <tr>
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100 text-sm">
                {profiles.map((p) => (
                  <tr key={p.id} className="hover:bg-ink-50">
                    <td className="px-4 py-3 font-medium text-ink-900">{p.display_name}</td>
                    <td className="px-4 py-3 text-ink-500">{p.email}</td>
                    <td className="px-4 py-3 text-ink-500">{new Date(p.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <select value={p.role} onChange={(e) => setRole(p, e.target.value)}
                        className="rounded-lg border border-ink-200 bg-white px-2 py-1 text-xs text-ink-700 outline-none">
                        <option value="user">user</option>
                        <option value="partner">partner</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: number; color: string }) {
  const colors: Record<string, string> = {
    amber: "bg-amber-100 text-amber-700",
    green: "bg-green-100 text-green-700",
    blue: "bg-blue-100 text-blue-700",
  };
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
      <span className={`grid h-11 w-11 place-items-center rounded-xl ${colors[color]}`}><Icon className="h-5 w-5" /></span>
      <div><p className="text-2xl font-bold text-ink-900">{value}</p><p className="text-xs text-ink-500">{label}</p></div>
    </div>
  );
}

type Row = AdminRow;
