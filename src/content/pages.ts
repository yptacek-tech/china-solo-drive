import type { Language } from "@/lib/i18n";

const cs = {
  contact: {
    title: "Kontakt | Čína Solo",
    heading: "Kontakt",
    lead: "Napište nám, kam a kdy jedete a co potřebujete vědět. Skeny dokladů prosím neposílejte.",
    faqLink: "Přečíst si časté dotazy",
    details: [
      "Čínu Solo provozuje Jan Ptáček",
      "IČO: 24398489",
      "Sídlo: Nad Okrouhlíkem 2372/14, 182 00 Praha, Česká republika",
    ],
  },
  success: {
    title: "Další kroky k vaší objednávce | Čína Solo",
    heading: "Děkujeme",
    lead: "Jakmile platba projde, pošleme vám e-mail s průvodcem a kontaktem na agenturu.",
    nextHeading: "Co bude následovat?",
    steps: [
      "Počkejte na náš e-mail. Kdyby nedorazil, podívejte se do spamu nebo napište na kontakt@cinasolo.cz.",
      "Skeny dokladů pošlete agentuře na adresu, kterou v e-mailu najdete. Nám je prosím neposílejte.",
    ],
    back: "Zpět na úvodní stránku",
  },
  notFound: {
    title: "Stránka nenalezena | Čína Solo",
    text: "Tuhle stránku jsme nenašli.",
    back: "Zpět na úvod",
  },
  blog: {
    title: "Blog | CinaSolo.cz",
    description: "Tipy a rady pro řízení v Číně. Průvodci, návody a praktické informace pro české řidiče.",
    heading: "Blog",
    lead: "Tipy, návody a praktické rady pro řízení v Číně",
    empty: "Připravujeme pro vás zajímavé články. Brzy zde najdete tipy a rady pro řízení v Číně.",
    readMore: "Číst více",
  },
};

const en: typeof cs = {
  contact: {
    title: "Contact | Čína Solo",
    heading: "Contact",
    lead: "Tell us where and when you are going and what you need to know. You can write in English or Czech. Please don't send scans of your documents.",
    faqLink: "Go to the FAQ",
    details: [
      "Čína Solo is run by Jan Ptáček",
      "Business ID (IČO): 24398489",
      "Registered address: Nad Okrouhlíkem 2372/14, 182 00 Prague, Czech Republic",
    ],
  },
  success: {
    title: "Next steps for your order | Čína Solo",
    heading: "Thank you",
    lead: "As soon as your payment goes through, we will email you the guide and the agency's contact details.",
    nextHeading: "What happens next?",
    steps: [
      "Wait for our email. If it doesn't arrive, check your spam folder or write to kontakt@cinasolo.cz.",
      "Send the scans of your documents to the agency, to the address in the email. Please don't send them to us.",
    ],
    back: "Back to the home page",
  },
  notFound: {
    title: "Page not found | Čína Solo",
    text: "We couldn't find this page.",
    back: "Back to home",
  },
  blog: {
    title: "Blog | Čína Solo",
    description: "Tips for driving in China: guides, how-tos and practical information for foreign drivers.",
    heading: "Blog",
    lead: "Tips, guides and practical advice for driving in China",
    empty: "We are working on the first articles. You will soon find tips for driving in China here.",
    readMore: "Read more",
  },
};

export const pages: Record<Language, typeof cs> = { cs, en };
