import { Search } from "lucide-react";
import { useApp } from "../lib/store";
import { useNavigate } from "../lib/router";
import { t } from "../lib/i18n";
import { useState } from "react";

interface Props {
  variant?: "hero" | "inline";
  initial?: string;
}

export function SearchBar({ variant = "inline", initial = "" }: Props) {
  const { lang } = useApp();
  const nav = useNavigate();
  const [q, setQ] = useState(initial);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    nav({ name: "explore" });
  };

  const hero = variant === "hero";

  return (
    <form
      onSubmit={submit}
      className={`flex items-center gap-2 ${hero ? "rounded-full bg-white/95 p-2 shadow-lift backdrop-blur" : "rounded-full border border-ink-200 bg-white p-1.5 shadow-soft"}`}
    >
      <div className="flex flex-1 items-center gap-2 px-3">
        <Search className={`h-5 w-5 ${hero ? "text-romania-red" : "text-ink-400"}`} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("search_placeholder", lang)}
          className={`w-full bg-transparent outline-none ${hero ? "py-2 text-base text-ink-900 placeholder:text-ink-400" : "py-1.5 text-sm text-ink-800 placeholder:text-ink-400"}`}
        />
      </div>
      <button
        type="submit"
        className={`rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 ${
          hero ? "bg-romania-red shadow-soft" : "bg-ink-900"
        }`}
      >
        {t("search_btn", lang)}
      </button>
    </form>
  );
}
