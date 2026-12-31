import type { Language } from "@/lib/i18n";

/** `{email}`, `{google}`, `{meta}`, `{stripe}` and `{authority}` become links on the page. */
const cs = {
  title: "Soukromí a cookies | Čína Solo",
  heading: "Soukromí a cookies",
  documents: {
    heading: "Doklady jdou přímo agentuře",
    paragraphs: [
      "Čína Solo nevyžaduje ani nearchivuje skeny pasu a řidičského průkazu. Pro překlad je zasíláte přímo agentuře v Číně na kontakt uvedený v instrukcích. Na kontakt@cinasolo.cz je neposílejte. Před odesláním si ověřte příjemce a jeho informace o zpracování údajů.",
      "Odlišné jsou kontaktní a objednávkové údaje: ty potřebujeme pro komunikaci, úhradu agentury a koordinaci dopravy. Tvrzení, že nezpracováváme vůbec žádné osobní údaje, by proto nebylo přesné.",
    ],
  },
  controller: {
    heading: "Kdo za údaje odpovídá",
    paragraphs: [
      "Provozovatel a koordinátor Čína Solo: Jan Ptáček, IČO 24398489, Nad Okrouhlíkem 2372/14, 182 00 Praha, Česká republika. Kontakt pro soukromí a objednávky: {email}.",
    ],
  },
  purposes: {
    heading: "Co zpracováváme a proč",
    items: [
      { label: "Objednávka a komunikace:", text: "jméno, e-mail, telefon, fakturační a doručovací údaje, číslo objednávky, její stav a obsah běžné komunikace. Účelem je plnění smlouvy, vyřízení dotazů a koordinace s agenturou." },
      { label: "Platba:", text: "Stripe zpracovává platební kartu; Čína Solo má informace o objednávce a výsledku platby, nikoli celé číslo karty. Nezbytné účetní údaje uchováváme podle zákonných povinností." },
      { label: "Analytika a reklama:", text: "pouze při udělení odpovídajícího souhlasu se zapnou Google Analytics nebo Google Ads a Meta Pixel. Mohou zpracovávat online identifikátory, technické údaje zařízení a návštěvy stránek. Neoznačujeme je za automaticky anonymní data." },
    ],
  },
  recipients: {
    heading: "Komu mohou údaje být předány",
    paragraphs: [
      "Stripe pro platbu; partnerské agentuře v Číně a doručovacím partnerům pouze údaje potřebné ke koordinaci objednávky a doručení; při souhlasu také Googlu a společnosti Meta pro zvolené účely měření. Příslušné orgány mohou obdržet údaje, pokud to vyžaduje zákon.",
      "Dokumenty zasíláte přímo zhotoviteli v Číně. Čína nemá obecné rozhodnutí EU o odpovídající ochraně údajů. Než podklady odešlete, vyžádejte si přesnou identitu agentury, způsob podání, dobu uchování a informace o zpracování a případném předání mimo EHP. Podrobnosti o partnerovi si můžete vyžádat i před objednávkou, bez zasílání dokladů.",
      "Google, Meta a Stripe mohou zpracovávat údaje i mimo EHP podle podmínek svých služeb a použitelných mechanismů pro předávání údajů. Jejich zásady: {google}, {meta}, {stripe}.",
    ],
  },
  cookies: {
    heading: "Volitelné cookies jsou ve výchozím stavu vypnuté",
    text: "Analytiku a reklamní měření volíte samostatně. Odmítnutí nebrání používání webu ani objednávce. Starší souhlas z předchozí verze lišty nepřebíráme.",
    tableCaption: "Přehled použitých úložišť a cookies",
    columns: ["Nástroj", "Účel", "Volba / doba"],
    rows: [
      ["cookie-consent-v2 (místní úložiště)", "Zapamatování nastavení", "Volba platí 180 dnů"],
      ["Google Analytics (_ga, _ga_*)", "Analýza návštěvnosti", "Analytický souhlas; obvykle až 2 roky"],
      ["Google Ads (_gcl_*)", "Reklamní měření", "Reklamní souhlas; podle typu, obvykle až 90 dnů"],
      ["Meta Pixel (_fbp, _fbc)", "Reklamní měření a publika", "Reklamní souhlas; obvykle až 90 dnů"],
    ],
    note: "Doby cookies se mohou obnovovat při další návštěvě se souhlasem. Odvolání souhlasu zastaví další měření podle příslušné volby a odstraní dostupné měřicí cookies na této doméně; již předaná data se tím automaticky nevymažou.",
    button: "Změnit nastavení cookies",
  },
  retention: {
    heading: "Jak dlouho údaje uchováváme",
    paragraphs: [
      "Údaje o objednávce a komunikaci uchováváme po dobu potřebnou k vyřízení a ochraně právních nároků, zpravidla 3 roky od vyřízení. Účetní dokumenty uchováváme po dobu vyžadovanou příslušnými předpisy. Skeny dokladů nejsou součástí našeho objednávkového úložiště.",
    ],
  },
  rights: {
    heading: "Vaše práva",
    paragraphs: [
      "Podle použitelných podmínek můžete žádat přístup, opravu, výmaz, omezení či přenos údajů a vznést námitku. Souhlas s měřením můžete odvolat v nastavení cookies. Pro další žádosti napište na kontakt@cinasolo.cz; ověření totožnosti řešíme přiměřeně konkrétní žádosti. Stížnost můžete podat u {authority}.",
    ],
  },
  authority: "Úřadu pro ochranu osobních údajů",
  updated: "Aktualizováno 14. listopadu 2026.",
};

const en: typeof cs = {
  title: "Privacy and cookies | Čína Solo",
  heading: "Privacy and cookies",
  documents: {
    heading: "Your documents go straight to the agency",
    paragraphs: [
      "Čína Solo does not ask for or keep scans of your passport and driving licence. You send them for translation directly to the agency in China, using the contact in your instructions. Please don't send them to kontakt@cinasolo.cz. Before you send them, check the recipient and how they handle your data.",
      "Contact and order details are different. We need them to communicate with you, pay the agency and arrange delivery, so we do process this personal data.",
    ],
  },
  controller: {
    heading: "Who is responsible for your data",
    paragraphs: [
      "Čína Solo is run by Jan Ptáček, business ID (IČO) 24398489, Nad Okrouhlíkem 2372/14, 182 00 Prague, Czech Republic. Contact for privacy and orders: {email}.",
    ],
  },
  purposes: {
    heading: "What we process and why",
    items: [
      { label: "Orders and communication:", text: "name, email, phone, billing and delivery details, order number and status, and the content of ordinary correspondence. We use these to fulfil the contract, answer your questions and coordinate with the agency." },
      { label: "Payment:", text: "Stripe processes your payment card. Čína Solo sees the order and the result of the payment, not the full card number. We keep the necessary accounting records as the law requires." },
      { label: "Analytics and advertising:", text: "Google Analytics, or Google Ads and Meta Pixel, are switched on only if you give the relevant consent. They may process online identifiers, technical data about your device and the pages you visit. This data is not necessarily anonymous." },
    ],
  },
  recipients: {
    heading: "Who may receive your data",
    paragraphs: [
      "Stripe, for the payment. Our partner agency in China and the delivery companies, only the details needed to coordinate your order and delivery. With your consent, also Google and Meta for the measurement you chose. Public authorities may receive data where the law requires it.",
      "You send your documents directly to the translator in China. The EU has not issued a general decision that China provides adequate data protection. Before you send your documents, ask for the agency's exact identity, how to submit them, how long they are kept, and how they are processed and possibly transferred outside the EEA. You can ask for details about our partner before you order, without sending any documents.",
      "Google, Meta and Stripe may also process data outside the EEA under their own terms and the applicable data transfer mechanisms. Their policies: {google}, {meta}, {stripe}.",
    ],
  },
  cookies: {
    heading: "Optional cookies are off by default",
    text: "You choose analytics and advertising measurement separately. If you refuse, you can still use the website and place an order. We do not carry over consent given in an earlier version of the cookie bar.",
    tableCaption: "Overview of the storage and cookies we use",
    columns: ["Tool", "Purpose", "Choice / duration"],
    rows: [
      ["cookie-consent-v2 (local storage)", "Remembers your settings", "Your choice is kept for 180 days"],
      ["Google Analytics (_ga, _ga_*)", "Analyses visits", "Analytics consent; usually up to 2 years"],
      ["Google Ads (_gcl_*)", "Measures advertising", "Advertising consent; depends on type, usually up to 90 days"],
      ["Meta Pixel (_fbp, _fbc)", "Measures advertising and builds audiences", "Advertising consent; usually up to 90 days"],
    ],
    note: "Cookie durations may be renewed when you visit again with consent. Withdrawing consent stops further measurement for that choice and removes the measurement cookies we can reach on this domain. Data already passed on is not deleted automatically.",
    button: "Change cookie settings",
  },
  retention: {
    heading: "How long we keep your data",
    paragraphs: [
      "We keep order and communication data for as long as we need it to complete your order and protect legal claims, usually 3 years after the order is completed. We keep accounting documents for as long as the law requires. Scans of your documents are not part of our order records.",
    ],
  },
  rights: {
    heading: "Your rights",
    paragraphs: [
      "Under the applicable conditions, you can ask for access to your data, its correction, deletion, restriction or transfer, and you can object to its processing. You can withdraw consent to measurement in the cookie settings. For other requests, write to kontakt@cinasolo.cz; how we verify your identity depends on the request. You can file a complaint with the {authority}.",
    ],
  },
  authority: "Czech Office for Personal Data Protection",
  updated: "Updated 14 November 2026.",
};

export const privacy: Record<Language, typeof cs> = { cs, en };
