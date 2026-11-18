import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "./supabase";
import type { Lang } from "./types";
import type { Session } from "@supabase/supabase-js";

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  session: Session | null;
}

const AppContext = createContext<AppState | undefined>(undefined);

function readStoredLang(): Lang {
  try {
    const v = localStorage.getItem("my-romania-lang");
    if (v === "ro" || v === "en" || v === "de" || v === "fr") return v;
  } catch { /* ignore */ }
  return "en";
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);
  const [session, setSession] = useState<Session | null>(null);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("my-romania-lang", l); } catch { /* ignore */ }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: s } }) => setSession(s));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      (async () => { setSession(s); })();
    });
    return () => subscription.unsubscribe();
  }, []);

  return <AppContext.Provider value={{ lang, setLang, session }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
