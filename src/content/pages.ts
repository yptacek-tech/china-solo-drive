import type { Language } from "@/lib/i18n";

const cs = {
  contact: {
    title: "Kontakt | Čína Solo",
    heading: "Kontakt",
    lead: "Máte dotaz k balíčku, agentuře nebo doručení? Napište nám. Skeny dokladů k dotazu nepřikládejte.",
    emailHint: "Klikněte pro odeslání e-mailu",
    faqLink: "Přejít na Časté dotazy (FAQ)",
    details: [
      "Provozovatel a koordinátor Čína Solo: Jan Ptáček",
      "IČO: 24398489",
      "Sídlo: Nad Okrouhlíkem 2372/14, 182 00 Praha, Česká republika",
    ],
  },
  success: {
    title: "Další kroky k vaší objednávce | Čína Solo",
    heading: "Další kroky k vaší objednávce",
    lead: "Po potvrzení platby vám pošleme průvodce a instrukce k přímému kontaktu s agenturou. Samotné zobrazení této stránky nepotvrzuje úhradu.",
    nextHeading: "Co bude následovat?",
    steps: [
      "Vyčkejte na potvrzení platby a instrukce e-mailem. Pokud potvrzení nedorazí, napište na kontakt@cinasolo.cz bez příloh s doklady.",
      "Potřebné podklady odešlete přímo agentuře na adresu v instrukcích, nikoli na kontaktní e-mail Čína Solo.",
    ],
    note: "Objednávka se týká překladu a zprostředkování. Nejde o žádost o řidičské oprávnění ani o potvrzení jeho vydání.",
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
    lead: "Have a question about the package, the agency or delivery? Write to us in English or Czech. Please don't attach scans of your documents.",
    emailHint: "Click to send an email",
    faqLink: "Go to the FAQ",
    details: [
      "Čína Solo is run by Jan Ptáček",
      "Business ID (IČO): 24398489",
      "Registered address: Nad Okrouhlíkem 2372/14, 182 00 Prague, Czech Republic",
    ],
  },
  success: {
    title: "Next steps for your order | Čína Solo",
    heading: "Next steps for your order",
    lead: "Once your payment is confirmed, we will send you the guide and instructions for contacting the agency directly. Seeing this page does not mean that your payment went through.",
    nextHeading: "What happens next?",
    steps: [
      "Wait for an email with your payment confirmation and instructions. If it doesn't arrive, write to kontakt@cinasolo.cz without attaching any documents.",
      "Send the required documents straight to the agency, to the address in the instructions. Please don't send them to the Čína Solo contact email.",
    ],
    note: "Your order is for the translation and its arrangement. It is not an application for a driving permit or a confirmation that one will be issued.",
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
