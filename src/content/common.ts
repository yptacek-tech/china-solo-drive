import type { Language } from "@/lib/i18n";

const cs = {
  nav: {
    guide: "Jak řídit v Číně",
    howItWorks: "Jak to funguje",
    package: "Co obsahuje služba",
    faq: "FAQ",
    blog: "Blog",
    cta: "Zobrazit balíček",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
  },
  switchTo: { short: "EN", label: "English version" },
  anchors: { howItWorks: "jak-to-funguje", package: "balicek", faq: "faq" },
  footer: {
    owner: "© 2026 Čína Solo · Jan Ptáček · IČO 24398489",
    summary: "Know-how a koordinace překladu u čínské agentury. Skeny dokladů zasíláte přímo agentuře.",
    terms: "Obchodní podmínky",
    privacy: "Ochrana osobních údajů",
    contact: "Kontakt",
    cookies: "Nastavení cookies",
  },
  cookies: {
    summary: "Volitelné cookies používáme k měření návštěvnosti a reklam.",
    settings: "Nastavení",
    hideSettings: "Skrýt nastavení",
    about: "O cookies",
    reject: "Odmítnout volitelné",
    accept: "Přijmout vše",
    optional: "Volitelné cookies",
    analytics: "Analytika",
    analyticsText: "Měření návštěvnosti pomocí Google Analytics.",
    marketing: "Reklamní měření",
    marketingText: "Měření reklamy a reklamní publika pomocí Google Ads a Meta Pixelu.",
    close: "Zavřít",
    save: "Uložit výběr",
  },
};

const en: typeof cs = {
  nav: {
    guide: "Driving in China",
    howItWorks: "How it works",
    package: "What you get",
    faq: "FAQ",
    blog: "Blog",
    cta: "See the package",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  switchTo: { short: "CZ", label: "Česká verze" },
  anchors: { howItWorks: "how-it-works", package: "package", faq: "faq" },
  footer: {
    owner: "© 2026 Čína Solo · Jan Ptáček · Business ID (IČO) 24398489",
    summary: "Know-how and help with ordering a translation from a Chinese agency. You send your scans straight to the agency.",
    terms: "Terms",
    privacy: "Privacy",
    contact: "Contact",
    cookies: "Cookie settings",
  },
  cookies: {
    summary: "We use optional cookies to measure visits and advertising.",
    settings: "Settings",
    hideSettings: "Hide settings",
    about: "About cookies",
    reject: "Reject optional",
    accept: "Accept all",
    optional: "Optional cookies",
    analytics: "Analytics",
    analyticsText: "Measures visits with Google Analytics.",
    marketing: "Advertising",
    marketingText: "Measures ads and builds ad audiences with Google Ads and Meta Pixel.",
    close: "Close",
    save: "Save choice",
  },
};

export const common: Record<Language, typeof cs> = { cs, en };
