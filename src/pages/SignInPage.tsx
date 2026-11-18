import { useState } from "react";
import { Mail, Lock, ArrowRight, AlertCircle, Mountain } from "lucide-react";
import { useApp } from "../lib/store";
import { useNavigate, Link } from "../lib/router";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";

export function SignInPage() {
  const { lang } = useApp();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      nav({ name: "account" });
    }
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
            <h1 className="display mt-4 text-2xl font-semibold text-ink-900">{t("sign_in_title", lang)}</h1>
            <p className="mt-1 text-sm text-ink-500">My Romania</p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <Field icon={Mail} label={t("email", lang)}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent py-2 text-sm text-ink-900 outline-none"
                placeholder="you@example.com" />
            </Field>
            <Field icon={Lock} label={t("password", lang)}>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent py-2 text-sm text-ink-900 outline-none"
                placeholder="••••••••" />
            </Field>
            <button type="submit" disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-romania-red px-4 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60">
              {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : <ArrowRight className="h-4 w-4" />}
              {t("nav_signin", lang)}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-500">
            {t("no_account", lang)}{" "}
            <Link to={{ name: "signup" }} className="font-semibold text-romania-red hover:underline">
              {t("nav_signup", lang)}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Field({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500">{label}</span>
      <div className="flex items-center gap-2 rounded-xl border border-ink-200 bg-ink-50 px-3 transition-colors focus-within:border-romania-blue focus-within:bg-white">
        <Icon className="h-4 w-4 text-ink-400" />
        {children}
      </div>
    </label>
  );
}

export function AuthBackdrop() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #002B7F 0%, #FCD116 50%, #CE1126 100%)" }} />
      <div className="absolute inset-0 bg-ink-950/40" />
      <div className="absolute -left-1/4 top-1/4 h-96 w-96 rounded-full bg-romania-yellow/30 blur-3xl animate-aurora" />
      <div className="absolute -right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-romania-red/30 blur-3xl animate-aurora" style={{ animationDelay: "8s" }} />
    </div>
  );
}
