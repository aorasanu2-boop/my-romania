import { useState } from "react";
import { ArrowLeft, Save, AlertCircle } from "lucide-react";
import { useApp } from "../lib/store";
import { Link } from "../lib/router";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";

const THEMES = ["crimson", "amber", "sky", "forest", "earth", "rose", "indigo", "teal", "sun", "coral", "royal", "slate", "emerald", "terracotta", "gold"];
const CATEGORIES = ["castle", "mountain", "city", "danube-delta", "seaside", "monastery"];
const PRICE_TIERS = { restaurant: ["budget", "mid", "fine"], hotel: ["budget", "mid", "luxury"] } as const;
const PRODUCT_CATEGORIES = ["craft", "food", "wine", "souvenir"];

export function PartnerNewPage({ kind }: { kind: string }) {
  const { lang, session } = useApp();
  const profile: any = null;
  const [nameEn, setNameEn] = useState("");
  const [nameRo, setNameRo] = useState("");
  const [shortEn, setShortEn] = useState("");
  const [descEn, setDescEn] = useState("");
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [theme, setTheme] = useState(THEMES[0]);
  const [priceTier, setPriceTier] = useState<string>("mid");
  const [price, setPrice] = useState("0");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (!session || (profile && profile.role === "user")) {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16 text-center">
        <Link to={{ name: "partner" }} className="rounded-full bg-romania-red px-5 py-2 text-sm font-semibold text-white">{t("nav_partner", lang)}</Link>
      </div>
    );
  }

  const tableMap: Record<string, string> = {
    destination: "destinations", restaurant: "restaurants", hotel: "hotels",
    event: "events", product: "local_products",
  };
  const table = tableMap[kind] ?? "destinations";

  const slugify = (s: string) => s.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const slug = slugify(nameEn) || `item-${Date.now()}`;
    const name = { en: nameEn, ro: nameRo || nameEn, de: nameEn, fr: nameEn };
    const short_desc = { en: shortEn, ro: shortEn, de: shortEn, fr: shortEn };
    const description = { en: descEn, ro: descEn, de: descEn, fr: descEn };

    const base: any = {
      slug, region, name, short_desc, description, image_theme: theme,
      lat: lat ? parseFloat(lat) : null, lng: lng ? parseFloat(lng) : null,
      approved: false, created_by: session!.user.id,
    };
    if (kind === "destination") base.category = category;
    if (kind === "restaurant") { base.cuisine = { en: "Romanian" }; base.price_tier = priceTier; }
    if (kind === "hotel") base.price_tier = priceTier;
    if (kind === "hotel") base.price_per_night = parseFloat(price) || 0;
    if (kind === "product") { base.category = category as any; base.price = parseFloat(price) || 0; if (!CATEGORIES.includes(category)) base.category = "craft"; }
    if (kind === "event") {
      if (!startDate || !endDate) { setError("Dates required for events"); setSubmitting(false); return; }
      base.start_date = startDate; base.end_date = endDate;
      base.location = { en: region };
    }
    if (kind === "product") base.category = PRODUCT_CATEGORIES.includes(category as any) ? category : "craft";

    const { error } = await supabase.from(table).insert(base);
    if (error) { setError(error.message); setSubmitting(false); return; }
    setDone(true);
    setSubmitting(false);
  };

  if (done) {
    return (
      <div className="grid min-h-[80vh] place-items-center bg-ink-50 pt-16 text-center">
        <div className="max-w-md rounded-2xl border border-ink-200 bg-white p-8 shadow-soft">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-green-100"><Save className="h-6 w-6 text-green-600" /></div>
          <h1 className="display mt-4 text-xl font-semibold text-ink-900">Submitted!</h1>
          <p className="mt-2 text-sm text-ink-500">Your {kind} was created and is pending approval by an admin.</p>
          <Link to={{ name: "partner" }} className="mt-4 rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white">
            {t("nav_partner", lang)}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ink-50 pt-16">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to={{ name: "partner" }} className="mb-6 flex items-center gap-1.5 text-sm text-ink-600 hover:text-ink-900">
          <ArrowLeft className="h-4 w-4" /> {t("nav_partner", lang)}
        </Link>
        <h1 className="display text-2xl font-semibold text-ink-900 capitalize">New {kind}</h1>
        <p className="mt-1 text-sm text-ink-500">Fields will be reviewed by an admin before going live.</p>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name (English)"><input required value={nameEn} onChange={(e) => setNameEn(e.target.value)} className="input" placeholder="Bran Castle" /></Field>
            <Field label="Name (Romanian)"><input value={nameRo} onChange={(e) => setNameRo(e.target.value)} className="input" placeholder="Castelul Bran" /></Field>
          </div>
          <Field label="Short description (English)"><input required value={shortEn} onChange={(e) => setShortEn(e.target.value)} className="input" placeholder="A medieval fortress..." /></Field>
          <Field label="Full description (English)"><textarea required value={descEn} onChange={(e) => setDescEn(e.target.value)} rows={4} className="input" placeholder="..." /></Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Region"><input value={region} onChange={(e) => setRegion(e.target.value)} className="input" placeholder="Brașov" /></Field>
            <Field label="Latitude"><input value={lat} onChange={(e) => setLat(e.target.value)} className="input" placeholder="45.51" type="number" step="any" /></Field>
            <Field label="Longitude"><input value={lng} onChange={(e) => setLng(e.target.value)} className="input" placeholder="25.36" type="number" step="any" /></Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Visual theme">
              <select value={theme} onChange={(e) => setTheme(e.target.value)} className="input">
                {THEMES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            {kind === "destination" && (
              <Field label="Category">
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
            )}
            {(kind === "restaurant" || kind === "hotel") && (
              <Field label="Price tier">
                <select value={priceTier} onChange={(e) => setPriceTier(e.target.value)} className="input">
                  {(PRICE_TIERS as any)[kind].map((t: string) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
            )}
            {kind === "product" && (
              <Field label="Category">
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
                  {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
            )}
            {(kind === "hotel" || kind === "product") && (
              <Field label={kind === "hotel" ? "Price / night (€)" : "Price (€)"}>
                <input value={price} onChange={(e) => setPrice(e.target.value)} className="input" type="number" step="any" />
              </Field>
            )}
            {kind === "event" && (
              <>
                <Field label="Start date"><input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input" /></Field>
                <Field label="End date"><input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input" /></Field>
              </>
            )}
          </div>
          <button type="submit" disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-romania-red px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
            {submitting ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : <Save className="h-4 w-4" />}
            Submit for review
          </button>
        </form>
      </div>

      <style>{`.input{width:100%;border-radius:0.75rem;border:1px solid #d8dde6;background:#f7f8fa;padding:0.5rem 0.75rem;font-size:0.875rem;outline:none}.input:focus{border-color:#002B7F;background:#fff}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">{label}</span>
      {children}
    </label>
  );
}
