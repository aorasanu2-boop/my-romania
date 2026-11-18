import { tr, t } from "./i18n";
import type { Lang, LocalizedText } from "./types";

export function tx(text: LocalizedText | string | undefined | null, lang: Lang): string {
  return tr(text, lang);
}

export function tc(key: Parameters<typeof t>[0], lang: Lang): string {
  return t(key, lang);
}

export function formatDate(iso: string, lang: Lang): string {
  const locale = { ro: "ro-RO", en: "en-GB", de: "de-DE", fr: "fr-FR" }[lang];
  try {
    return new Date(iso).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return iso;
  }
}
