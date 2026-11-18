import { useEffect, useState } from "react";
import { User as UserIcon, Mail, Heart, LayoutDashboard, Shield, LogOut, Mountain } from "lucide-react";
import { useApp } from "../lib/store";
import { useNavigate, Link } from "../lib/router";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";
import { LANGUAGES } from "../lib/i18n";
import type { Lang } from "../lib/types";
import type { Favorite } from "../lib/types";

export function AccountPage() {
  const { lang, setLang, session } = useApp();
  const nav = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [favs, setFavs] = useState<Favorite[]>([]);

  useEffect(() => {
    if (!session?.user) { setLoading(false); return; }
    (async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", session.user.id).maybeSingle();
      if (data) { setProfile(data); setDisplayName(data.display_name ?? ""); setBio(data.bio ?? ""); }
      setLoading(false);
    })();
  }, [session]);

  useEffect(() => {
    if (!session?.user) return;
    (async () => {
      const { data } = await supabase.from("favorites").select("*").eq("user_id", session.user.id).order("created_at", { ascending: false });
      setFavs((data ?? []) as Favorite[]);
    })();
  }, [session]);

  if (loading) {
    return <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16"><div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-romania-red" /></div>;
  }
  if (!session || !profile) {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16 text-center">
        <div>
          <p className="text-lg text-ink-700">{t("nav_signin", lang)}</p>
          <Link to={{ name: "signin" }} className="mt-4 rounded-full bg-romania-red px-5 py-2 text-sm font-semibold text-white">
            {t("nav_signin", lang)}
          </Link>
        </div>
      </div>
    );
  }

  const save = async () => {
    if (!profile) return;
    setSaving(true);
    await supabase.from("profiles").update({ display_name: displayName, bio, preferred_language: lang }).eq("id", profile.id);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const roleLabel: Record<string, string> = { user: "User", partner: t("nav_partner", lang), admin: t("nav_admin", lang) };

  return (
    <div className="bg-ink-50 pt-16">
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-ink-950 via-ink-900 to-romania-blue/40">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-romania-red/30 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-romania-blue to-romania-red text-2xl font-bold text-white">
              {profile.display_name?.[0]?.toUpperCase() ?? "U"}
            </span>
            <div>
              <h1 className="display text-2xl font-semibold text-white sm:text-3xl">{profile.display_name}</h1>
              <p className="text-white/70">{profile.email}</p>
              <span className="mt-1 inline-block rounded-full bg-gold-400/90 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ink-900">
                {roleLabel[profile.role]}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* edit profile */}
          <div className="lg:col-span-2 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
            <h2 className="display text-lg font-semibold text-ink-900">{t("nav_account", lang)}</h2>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">{t("display_name", lang)}</span>
                <div className="flex items-center gap-2 rounded-xl border border-ink-200 bg-ink-50 px-3">
                  <UserIcon className="h-4 w-4 text-ink-400" />
                  <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full bg-transparent py-2 text-sm outline-none" />
                </div>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">{t("email", lang)}</span>
                <div className="flex items-center gap-2 rounded-xl border border-ink-200 bg-ink-50 px-3 text-ink-500">
                  <Mail className="h-4 w-4" />
                  <span className="py-2 text-sm">{profile.email}</span>
                </div>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">Bio</span>
                <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3}
                  className="w-full rounded-xl border border-ink-200 bg-ink-50 px-3 py-2 text-sm outline-none focus:border-romania-blue"
                  placeholder="..." />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">Language</span>
                <div className="flex gap-2">
                  {LANGUAGES.map((l) => (
                    <button key={l.code} onClick={() => setLang(l.code as Lang)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm ${lang === l.code ? "border-romania-blue bg-romania-blue/10 font-semibold text-ink-900" : "border-ink-200 text-ink-600 hover:bg-ink-100"}`}>
                      <span>{l.flag}</span> <span className="hidden sm:inline">{l.label}</span>
                    </button>
                  ))}
                </div>
              </label>
              <div className="flex items-center gap-3">
                <button onClick={save} disabled={saving}
                  className="rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
                  {saving ? "..." : "Save"}
                </button>
                {saved && <span className="text-sm text-green-600">Saved</span>}
              </div>
            </div>
          </div>

          {/* sidebar */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-900"><Heart className="h-4 w-4 text-romania-red" /> {t("save_fav", lang)}</h3>
              <p className="mt-2 text-3xl font-bold text-ink-900">{favs.length}</p>
              <p className="text-xs text-ink-500">{t("nav_destinations", lang).toLowerCase()}</p>
            </div>

            {(profile.role === "partner" || profile.role === "admin") && (
              <Link to={{ name: "partner" }}
                className="flex w-full items-center gap-3 rounded-2xl border border-ink-200 bg-white p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
                <LayoutDashboard className="h-5 w-5 text-gold-600" />
                <div><p className="font-semibold text-ink-900">{t("nav_partner", lang)}</p><p className="text-xs text-ink-500">{t("nav_dashboard", lang)}</p></div>
              </Link>
            )}
            {profile.role === "admin" && (
              <Link to={{ name: "admin" }}
                className="flex w-full items-center gap-3 rounded-2xl border border-ink-200 bg-white p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
                <Shield className="h-5 w-5 text-romania-blue" />
                <div><p className="font-semibold text-ink-900">{t("nav_admin", lang)}</p><p className="text-xs text-ink-500">{t("nav_dashboard", lang)}</p></div>
              </Link>
            )}
            <button onClick={async () => { await supabase.auth.signOut(); nav({ name: "home" }); }}
              className="flex w-full items-center gap-3 rounded-2xl border border-ink-200 bg-white p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
              <LogOut className="h-5 w-5 text-ink-500" />
              <div><p className="font-semibold text-ink-900">{t("nav_signout", lang)}</p></div>
            </button>
          </div>
        </div>

        {/* favorites list */}
        {favs.length > 0 && (
          <div className="mt-8">
            <h2 className="display mb-4 text-lg font-semibold text-ink-900">{t("save_fav", lang)}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {favs.map((f) => (
                <div key={f.id} className="flex items-center justify-between rounded-xl border border-ink-200 bg-white p-3">
                  <div className="flex items-center gap-2">
                    <Mountain className="h-4 w-4 text-romania-red" />
                    <span className="text-sm text-ink-700">{f.target_type}</span>
                  </div>
                  <span className="text-xs text-ink-400">{f.target_id.slice(0, 8)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
