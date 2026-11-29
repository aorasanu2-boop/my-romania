import { useEffect, useState, useCallback } from "react";
import type { AnchorHTMLAttributes } from "react";
import { createElement } from "react";

export type Route =
  | { name: "home" }
  | { name: "map" }
  | { name: "explore" }
  | { name: "destination"; slug: string }
  | { name: "itinerary" }
  | { name: "routes" }
  | { name: "route"; slug: string }
  | { name: "experiences"; tab?: string }
  | { name: "gastronomy" }
  | { name: "tools" }
  | { name: "hotels" }
  | { name: "restaurants" }
  | { name: "events" }
  | { name: "marketplace" }
  | { name: "signin" }
  | { name: "signup" }
  | { name: "account" }
  | { name: "partner" }
  | { name: "partner-new"; kind?: string }
  | { name: "admin" }
  | { name: "assistant" }
  | { name: "about" }
  | { name: "contact" }
  | { name: "sources" }
  | { name: "editorial-policy" }
  | { name: "affiliate-disclosure" }
  | { name: "privacy-policy" }
  | { name: "blog" }
  | { name: "blog-article"; slug: string };

function parsePath(): Route {
  const raw = window.location.pathname.replace(/^\/+/, "");
  const parts = raw.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  switch (parts[0]) {
    case "map": return { name: "map" };
    case "explore": return { name: "explore" };
    case "destination": return { name: "destination", slug: parts[1] ?? "" };
    case "itinerary": return { name: "itinerary" };
    case "routes": return { name: "routes" };
    case "route": return { name: "route", slug: parts[1] ?? "" };
    case "experiences": {
        const tab = parts[1] ?? "";
        return tab ? { name: "experiences", tab } : { name: "experiences" };
      }
    case "gastronomy": return { name: "gastronomy" };
    case "tools": return { name: "tools" };
    case "hotels": return { name: "hotels" };
    case "restaurants": return { name: "restaurants" };
    case "events": return { name: "events" };
    case "marketplace": return { name: "marketplace" };
    case "signin": return { name: "signin" };
    case "signup": return { name: "signup" };
    case "account": return { name: "account" };
    case "partner": return { name: "partner" };
    case "partner-new": return { name: "partner-new" };
    case "admin": return { name: "admin" };
    case "assistant": return { name: "assistant" };
    case "about": return { name: "about" };
    case "contact": return { name: "contact" };
    case "sources": return { name: "sources" };
    case "editorial-policy": return { name: "editorial-policy" };
    case "affiliate-disclosure": return { name: "affiliate-disclosure" };
    case "privacy-policy": return { name: "privacy-policy" };
    case "blog": {
      if (parts[1]) return { name: "blog-article", slug: parts[1] };
      return { name: "blog" };
    }
    default: return { name: "home" };
  }
}

function rawPath(route: Route): string {
  switch (route.name) {
    case "home": return "/";
    case "map": return "/map";
    case "explore": return "/explore";
    case "destination": return `/destination/${route.slug}`;
    case "itinerary": return "/itinerary";
    case "routes": return "/routes";
    case "route": return `/route/${route.slug}`;
    case "experiences": return route.tab ? `/experiences/${route.tab}` : "/experiences";
    case "gastronomy": return "/gastronomy";
    case "tools": return "/tools";
    case "hotels": return "/hotels";
    case "restaurants": return "/restaurants";
    case "events": return "/events";
    case "marketplace": return "/marketplace";
    case "signin": return "/signin";
    case "signup": return "/signup";
    case "account": return "/account";
    case "partner": return "/partner";
    case "partner-new": return "/partner-new";
    case "admin": return "/admin";
    case "assistant": return "/assistant";
    case "about": return "/about";
    case "contact": return "/contact";
    case "sources": return "/sources";
    case "editorial-policy": return "/editorial-policy";
    case "affiliate-disclosure": return "/affiliate-disclosure";
    case "privacy-policy": return "/privacy-policy";
    case "blog": return "/blog";
    case "blog-article": return `/blog/${route.slug}`;
  }
}

export function buildPath(route: Route): string {
  const path = rawPath(route);
  return path === "/" ? path : `${path}/`;
}

export function navigate(route: Route) {
  const path = buildPath(route);
  window.history.pushState({}, "", path);
  window.scrollTo({ top: 0 });
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parsePath());
  useEffect(() => {
    const onPop = () => setRoute(parsePath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return route;
}

export function useNavigate() {
  return useCallback((route: Route) => navigate(route), []);
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: Route;
  children: React.ReactNode;
};

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const href = buildPath(to);
  return createElement(
    "a",
    {
      href,
      ...rest,
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (onClick) onClick(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      },
    },
    children
  );
}
