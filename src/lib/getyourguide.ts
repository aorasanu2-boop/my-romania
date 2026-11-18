import type { Lang } from "./types";

export const GYG_PARTNER_ID = "KKPWLGO";

const GYG_SCRIPT_SRC = "https://widget.getyourguide.com/dist/pa.umd.production.min.js";

const GYG_LOCALE: Record<Lang, string> = {
  en: "en-US",
  ro: "ro-RO",
  de: "de-DE",
  fr: "fr-FR",
};

let scriptPromise: Promise<void> | null = null;

export function loadGetYourGuideScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GYG_SCRIPT_SRC}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = GYG_SCRIPT_SRC;
    script.async = true;
    script.dataset.gygPartnerId = GYG_PARTNER_ID;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("GetYourGuide widget failed to load"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

export function getYourGuideLocale(lang: Lang): string {
  return GYG_LOCALE[lang];
}

export function getYourGuideSearchUrl(query: string): string {
  const params = new URLSearchParams({ q: query, partner_id: GYG_PARTNER_ID });
  return `https://www.getyourguide.com/s/?${params.toString()}`;
}
