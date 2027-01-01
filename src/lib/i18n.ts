import { useLocation } from "react-router-dom";

export type Language = "cs" | "en";

export const SITE_URL = "https://cinasolo.cz";
export const dateLocale: Record<Language, string> = { cs: "cs-CZ", en: "en-GB" };

/** Every page exists in both languages, so the header can always link to its counterpart. */
export const routes = {
  home: { cs: "/", en: "/en" },
  guide: { cs: "/jak-ridit-v-cine", en: "/en/driving-in-china" },
  terms: { cs: "/obchodni-podminky", en: "/en/terms" },
  privacy: { cs: "/ochrana-osobnich-udaju", en: "/en/privacy" },
  contact: { cs: "/kontakt", en: "/en/contact" },
  success: { cs: "/success", en: "/en/success" },
  blog: { cs: "/blog", en: "/en/blog" },
  roadTrips: { cs: "/blog/kam-v-cine-autem", en: "/en/blog/where-to-drive-in-china" },
  hainan: { cs: "/blog/chaj-nan-autem", en: "/en/blog/hainan-by-car" },
} as const;

export type Page = keyof typeof routes;

const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

export function languageOf(pathname: string): Language {
  return /^\/en(\/|$)/.test(pathname) ? "en" : "cs";
}

export function pageOf(pathname: string): Page | undefined {
  const path = normalize(pathname);
  return (Object.keys(routes) as Page[]).find(page => routes[page].cs === path || routes[page].en === path);
}

export function useLanguage() {
  const { pathname } = useLocation();
  const language = languageOf(pathname);
  const page = pageOf(pathname);
  const other: Language = language === "cs" ? "en" : "cs";
  return {
    language,
    page,
    other,
    otherPath: routes[page ?? "home"][other],
    path: (target: Page) => routes[target][language],
  };
}
