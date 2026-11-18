import { useState } from "react";
import { Mail, Lock, User as UserIcon, ArrowRight, AlertCircle, Mountain } from "lucide-react";
import { useApp } from "../lib/store";
import { useNavigate, Link } from "../lib/router";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";
import { Field, AuthBackdrop } from "./SignInPage";

export function SignUpPage() {
  const { lang } = useApp();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: name } },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    if (data.user) {
      await supabase.from("profiles").upsert({
        id: data.user.id,
        email,
        display_name: name,
        preferred_language: lang,
      });
    }
    nav({ name: "account" });
  };

  return (
    <div className="relative grid min-h-screen place-items-center bg-ink-50 px-4 pt-16">
      <AuthBackdrop />
      <div className="relative w-full max-w-md">
        <div className="rounded-3xl border border-ink-200 bg-white p-8 shadow-lift">
          <div className="mb-6 text-center">
            <span
              className="mx-auto grid h-12 w-12 place-items-center rounded-2xl shadow-soft"
              style={{ backgroundImage: "linear-gradient(135deg, #002B7F 0%, #002B7F 33%, #FCD116 33%, #FCD116 66%, #CE1126 66%)" }}
            >
              <Mountain className="h-6 w-6 text-white" strokeWidth={2.4} />
            </span>
            <h1 className="display mt-4 text-2xl font-semibold text-ink-900">{t("sign_up_title", lang)}</h1>
            <p className="mt-1 text-sm text-ink-500">My Romania</p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <Field icon={UserIcon} label={t("display_name", lang)}>
              <input required value={name} onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent py-2 text-sm text-ink-900 outline-none"
                placeholder="Ion Popescu" />
            </Field>
            <Field icon={Mail} label={t("email", lang)}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent py-2 text-sm text-ink-900 outline-none"
                placeholder="you@example.com" />
            </Field>
            <Field icon={Lock} label={t("password", lang)}>
              <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent py-2 text-sm text-ink-900 outline-none"
                placeholder="••••••••" />
            </Field>
            <button type="submit" disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-romania-red px-4 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60">
              {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : <ArrowRight className="h-4 w-4" />}
              {t("nav_signup", lang)}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-500">
            {t("have_account", lang)}{" "}
            <Link to={{ name: "signin" }} className="font-semibold text-romania-red hover:underline">
              {t("nav_signin", lang)}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
