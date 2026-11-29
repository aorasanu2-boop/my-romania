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

// Small or very local places have no dedicated tours on GetYourGuide. Without a
// match, the widget falls back to popular tours worldwide, so these places
// search the nearest well-known tourist hub instead.
const NEARBY_HUB: Record<string, string> = {
  "barajul-paltinu": "Sinaia",
  "valea-doftanei": "Sinaia",
  "azuga-ski": "Sinaia",
  "busteni-ski": "Busteni",
  "2-mai-beach": "Constanta",
  "olimp-beach": "Constanta",
  "saturn-beach": "Constanta",
  "venus-beach": "Constanta",
  "neptun-beach": "Constanta",
  "eforie-sud-beach": "Constanta",
  "eforie-nord-beach": "Constanta",
  "costinesti-beach": "Constanta",
  "vama-veche-beach": "Constanta",
  "harghita-bai": "Brasov",
  "straja-ski": "Hunedoara",
  "cavnic-ski": "Maramures",
  "durau-ski": "Bicaz Gorge",
  "rupea-citadel": "Brasov",
  "fagaras-fortress": "Brasov",
  "beech-forests": "Transylvania",
  "creasta-fagaras": "Transfagarasan",
  "balea-lake-capra-lake": "Transfagarasan",
  "negoiu-peak": "Transfagarasan",
  "ceahlau-toaca": "Bicaz Gorge",
  "durau-toaca-peak": "Bicaz Gorge",
  "apuseni-cetatile-ponorului": "Apuseni",
  "padis-cetatile-ponorului": "Apuseni",
  "retezat-gemenele": "Hunedoara",
  "poiana-pelegii-bucura-lake": "Hunedoara",
  "prapastiile-zarnestilor": "Brasov",
  "bucegi-platoul": "Bucegi",
  "busteni-babele-sfinxul": "Bucegi",
  "busteni-jepii-mici-caraiman": "Bucegi",
};

/** Search text for the widget: always scoped to Romania. */
export function getYourGuideQuery(slug: string, name: string): string {
  const place = NEARBY_HUB[slug] ?? name;
  return `${place}, Romania`;
}

export function getYourGuideSearchUrl(query: string): string {
  const params = new URLSearchParams({ q: query, partner_id: GYG_PARTNER_ID });
  return `https://www.getyourguide.com/s/?${params.toString()}`;
}
