import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useRoute, buildPath } from "../lib/router";
import type { Route } from "../lib/router";

const SITE_URL = "https://discovermyromania.ro";

export interface SEOMetadata {
  title: string;
  description: string;
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  breadcrumbs?: { name: string; path: string }[];
}

const PAGE_SEO: Record<string, { title: string; description: string }> = {
  home: {
    title: "Romania Travel Guide: Places to Visit | My Romania",
    description: "Discover Romania tourism, from the Carpathian Mountains and Transylvanian castles to the Danube Delta and Black Sea. Plan your Romania travel with our interactive guide.",
  },
  map: {
    title: "Interactive Map of Romania | Regions, Attractions & Places to Visit",
    description: "Explore an interactive map of Romania's historic regions, landmarks, natural wonders, cities, beaches and mountain destinations.",
  },
  explore: {
    title: "Explore Romania Destinations | Castles, Mountains, Beaches & UNESCO Sites",
    description: "Find the best places to visit in Romania, including castles, ski resorts, beaches, UNESCO heritage sites, cities and national parks.",
  },
  itinerary: {
    title: "Romania Trip Planner | Create Your Perfect Travel Itinerary",
    description: "Build a personalized Romania travel itinerary around mountains, castles, food, culture, nature and the Black Sea coast.",
  },
  routes: {
    title: "Hiking & Cycling Routes in Romania | Carpathian Trails & Outdoor Travel",
    description: "Explore hiking, cycling and outdoor routes across Romania, from the Făgăraș and Bucegi Mountains to the Danube Delta.",
  },
  experiences: {
    title: "Romania Travel Experiences | Castles, Beaches, Ski Resorts & UNESCO",
    description: "Discover memorable Romania travel experiences, including Transylvanian castles, painted churches, ski resorts, beaches and wild landscapes.",
  },
  gastronomy: {
    title: "Romanian Food & Wine | Traditional Dishes, Regions & Travel Guide",
    description: "Taste Romania through traditional dishes, local ingredients and indigenous wines, from sarmale and mămăligă to regional specialties.",
  },
  tools: {
    title: "Romania Travel Tools | Currency, Transport, Weather & Useful Information",
    description: "Prepare for travel in Romania with practical tools and information about currency, transport, weather, emergencies and local travel.",
  },
  hotels: {
    title: "Hotels in Romania | Places to Stay Near Top Destinations",
    description: "Find places to stay in Romania near castles, mountain resorts, cities, beaches and other popular travel destinations.",
  },
  restaurants: {
    title: "Restaurants in Romania | Where to Eat Romanian Food",
    description: "Discover restaurants across Romania and find places to enjoy traditional Romanian cuisine, regional dishes and local dining.",
  },
  events: {
    title: "Events in Romania | Festivals, Culture & Things to Do",
    description: "Find festivals, cultural events and seasonal things to do across Romania, from historic cities to mountain and coastal destinations.",
  },
  marketplace: {
    title: "Romanian Products & Souvenirs | Local Food, Wine & Crafts",
    description: "Shop Romanian local products, traditional crafts, regional food, wine and meaningful souvenirs from across the country.",
  },
  signin: {
    title: "Sign In | My Romania Tourism Guide",
    description: "Sign in to manage your My Romania travel planning and saved discoveries.",
  },
  signup: {
    title: "Create an Account | My Romania Tourism Guide",
    description: "Create your My Romania account to save destinations and plan your Romania travel experiences.",
  },
  account: {
    title: "My Account | My Romania Tourism Guide",
    description: "Manage your My Romania profile, saved destinations and travel plans.",
  },
  partner: {
    title: "Tourism Partners | Join My Romania",
    description: "Connect your Romanian tourism business with travelers discovering destinations, experiences and local services.",
  },
  "partner-new": {
    title: "Add a Tourism Listing | My Romania",
    description: "Submit a Romanian tourism destination, experience or service for travelers to discover.",
  },
  admin: {
    title: "Administration | My Romania",
    description: "Manage My Romania tourism content and listings.",
  },
  assistant: {
    title: "Romania Travel Assistant | Plan Your Trip",
    description: "Get help planning a trip to Romania with destination, activity, food and travel ideas.",
  },
  about: {
    title: "About My Romania | Independent Travel Guide",
    description: "Learn about My Romania, an independent travel guide to Romanian destinations, culture, cuisine, and outdoor experiences.",
  },
  contact: {
    title: "Contact My Romania | Get in Touch",
    description: "Contact My Romania with questions, feedback, corrections, or partnership inquiries.",
  },
  sources: {
    title: "Sources & References | My Romania",
    description: "Review the sources and references used for My Romania destination, trail, and cultural content.",
  },
  "editorial-policy": {
    title: "Editorial Policy | My Romania",
    description: "Learn how My Romania creates, reviews, sources, and corrects its independent travel content.",
  },
  blog: {
    title: "Romania Travel Blog | Guides, Tips & Stories | My Romania",
    description: "Travel guides, tips and stories about Romania — from Brașov and Transylvania to the Black Sea coast, with practical advice for every visitor.",
  },
};

const NOINDEX_ROUTES = new Set(["admin", "account", "signin", "signup", "partner-new", "assistant"]);

function formatSlug(slug: string): string {
  return slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function getDefaultMetadata(route: Route): SEOMetadata {
  if (route.name === "destination") {
    const name = formatSlug(route.slug);
    return {
      title: `${name} | Romania Travel Guide & Things to Do`,
      description: `Discover ${name} in Romania with travel information, things to do, attractions, practical details and nearby places to visit.`,
    };
  }
  if (route.name === "route") {
    const name = formatSlug(route.slug);
    return {
      title: `${name} | Hiking Route in Romania`,
      description: `Explore the ${name} hiking route in Romania with trail details, difficulty, distance, mountain scenery, safety information and directions.`,
    };
  }
  if (route.name === "blog-article") {
    return {
      title: "Top 10 Things to Do in Brașov, Romania (2026 Guide) | My Romania",
      description: "The best things to do in Brașov: the Black Church, Rope Street, Tâmpa Mountain, Bran Castle and more, plus tips on getting there and when to go.",
    };
  }
  return PAGE_SEO[route.name] ?? PAGE_SEO.home;
}

function buildUrl(route: Route): string {
  return `${SITE_URL}${buildPath(route)}`;
}

interface SEOContextValue {
  setMetadata: (metadata: SEOMetadata | null) => void;
}

const SEOContext = createContext<SEOContextValue>({ setMetadata: () => {} });

export function usePageSEO(metadata: SEOMetadata | null) {
  const { setMetadata } = useContext(SEOContext);
  useEffect(() => { setMetadata(metadata); }, [metadata, setMetadata]);
}

function setMeta(name: string, content: string) {
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!tag) { tag = document.createElement("meta"); tag.setAttribute("name", name); document.head.appendChild(tag); }
  tag.setAttribute("content", content);
}

function setProperty(property: string, content: string) {
  let tag = document.head.querySelector(`meta[property="${property}"]`);
  if (!tag) { tag = document.createElement("meta"); tag.setAttribute("property", property); document.head.appendChild(tag); }
  tag.setAttribute("content", content);
}

function applySEO(metadata: SEOMetadata, route: Route) {
  const url = buildUrl(route);
  const image = metadata.image ?? `${SITE_URL}/images/carpathians.jpg`;

  document.title = metadata.title;
  setMeta("description", metadata.description);
  setMeta("robots", NOINDEX_ROUTES.has(route.name) ? "noindex, nofollow" : "index, follow");
  setProperty("og:type", "website");
  setProperty("og:site_name", "My Romania");
  setProperty("og:title", metadata.title);
  setProperty("og:description", metadata.description);
  setProperty("og:url", url);
  setProperty("og:image", image);
  setProperty("og:locale", "en_US");
  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:title", metadata.title);
  setMeta("twitter:description", metadata.description);
  setMeta("twitter:image", image);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
  canonical.href = url;

  let sd = document.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld="true"]');
  if (!sd) { sd = document.createElement("script"); sd.type = "application/ld+json"; sd.dataset.seoJsonld = "true"; document.head.appendChild(sd); }

  const baseSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": route.name === "home" ? "WebSite" : "WebPage",
    name: metadata.title,
    description: metadata.description,
    url,
    isPartOf: { "@type": "WebSite", name: "My Romania", url: SITE_URL },
  };

  const schemas: Record<string, unknown>[] = [baseSchema];

  if (metadata.breadcrumbs && metadata.breadcrumbs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: metadata.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: `${SITE_URL}${b.path}`,
      })),
    });
  }

  if (metadata.jsonLd) {
    const extra = Array.isArray(metadata.jsonLd) ? metadata.jsonLd : [metadata.jsonLd];
    schemas.push(...extra);
  }

  sd.textContent = JSON.stringify(schemas);
}

export function SEOProvider({ children }: { children: ReactNode }) {
  const route = useRoute();
  const routeKey = route.name + ("slug" in route ? `:${route.slug}` : "") + ("tab" in route ? `:${route.tab}` : "");
  const [state, setState] = useState<{ routeKey: string; override: SEOMetadata | null }>({ routeKey: "", override: null });

  const setMetadata = useCallback((m: SEOMetadata | null) => setState((prev) => ({ routeKey: prev.routeKey, override: m })), []);
  const value = useMemo(() => ({ setMetadata }), []);

  const override = state.routeKey === routeKey ? state.override : null;
  const metadata = override ?? getDefaultMetadata(route);

  useEffect(() => { applySEO(metadata, route); }, [metadata, route]);

  return <SEOContext.Provider value={value}>{children}</SEOContext.Provider>;
}
