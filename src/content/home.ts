import type { Language } from "@/lib/i18n";
import type { DeliveryOption } from "@/lib/stripe";

const cs = {
  title: "Průvodce řízením v Číně a koordinace překladu | Čína Solo",
  service: {
    name: "Průvodce řízením v Číně a koordinace překladu",
    description:
      "Praktický průvodce a koordinace objednávky, platby a doručení překladu od čínské agentury. Doklady posíláte přímo agentuře. Řidičské oprávnění vydává čínský úřad.",
    type: "Informační průvodce a koordinace překladu",
    offer: "Know-how, koordinace a náklady na překlad agenturou; doprava dle zvolené varianty.",
  },
  hero: {
    imageAlt: "Horská silnice v Číně",
    heading: "Připravte se na řízení",
    headingAccent: "v Číně.",
    lead: "Dostanete praktického průvodce a pomoc s objednávkou překladu. Vy zaplatíte jednou, my uhradíme překlad čínské agentuře a domluvíme jeho doručení. Skeny dokladů posíláte přímo agentuře.",
    note: "Čína Solo poskytuje know-how a koordinaci. Překlad vyhotovuje agentura; žádost o řidičské oprávnění si vyřídíte u čínského úřadu. Samotný překlad k řízení neopravňuje.",
    cta: "Zobrazit balíček a cenu",
  },
  warning: {
    strong: "Překlad není povolení k řízení.",
    text: "O přijetí překladu a vydání oprávnění rozhoduje příslušný čínský úřad. Před objednávkou si u něj ověřte aktuální požadavky.",
  },
  howItWorks: {
    heading: "Jak to funguje?",
    lead: "My řešíme komunikaci a platbu, agentura překládá, vy máte své doklady pod kontrolou.",
    steps: [
      {
        title: "Jedna objednávka a platba",
        description:
          "Vyberete doručení a zaplatíte balíček. Zahrnuje průvodce, koordinaci a náklady na překlad. Platbu agentuře a domluvu objednávky vyřídíme za vás.",
      },
      {
        title: "Agentura vyhotoví překlad",
        description:
          "Dostanete kontakt a instrukce. Skeny potřebných dokladů pošlete přímo agentuře, která překlad vyhotoví. Čína Solo jejich kopie nevyžaduje; řešíme stav objednávky.",
      },
      {
        title: "Překlad vám dorazí",
        description:
          "Koordinujeme doručení na vybranou adresu. S průvodcem se připravíte na osobní návštěvu úřadu, kde podáte vlastní žádost. O vydání oprávnění rozhoduje úřad.",
      },
    ],
  },
  pricing: {
    heading: "Co si objednáváte?",
    name: "Průvodce a koordinace překladu",
    priceNote: "Cena balíčku bez dopravy. Zahrnuje průvodce, koordinaci a překlad agenturou.",
    features: [
      "Praktický průvodce a instrukce pro přípravu na cestu",
      "Náklady na překlad průkazu a podkladů ke kategoriím oprávnění u čínské agentury",
      "Komunikace s agenturou a úhrada její práce z vaší platby",
      "Koordinace doručení do ČR nebo na adresu v Číně",
    ],
    payment:
      "Platbu za balíček přijímá Čína Solo a z ní hradí překlad agentuře. Skeny dokladů posíláte přímo agentuře. Podání žádosti, vydání řidičského oprávnění ani správní poplatky nejsou součástí ceny.",
    readFirst: "Před objednávkou si přečtěte",
    termsLink: "obchodní podmínky",
    and: "a",
    privacyLink: "informace o osobních údajích",
    /** Shown only where the visitor may expect something the service does not cover. */
    beforeOrder: "",
    deliveryLegend: "Vyberte doručení",
    deliveryNote: "Ceny vpravo zahrnují balíček i dopravu.",
    delivery: {
      CZ_STANDARD: "Standardní doručení do ČR",
      CZ_EXPRESS: "Expresní doručení do ČR",
      CN: "Doručení po Číně",
    } as Record<DeliveryOption, string>,
    shipping: "Doprava",
    freeShipping: "Doprava zdarma",
    total: "Celkem včetně dopravy",
    cta: "Pokračovat k platbě",
    secure: "Bezpečná platba kartou",
  },
  support: {
    heading: "Víte, kdo řeší kterou část",
    roles: [
      { title: "Čína Solo", text: "Průvodce, komunikace o objednávce, přijetí platby, úhrada agentury a koordinace dopravy. Provozovatelem je Jan Ptáček, IČO 24398489." },
      { title: "Čínská agentura", text: "Přebírá podklady přímo od vás a vyhotovuje překlad. Skeny pasu a průkazu nepřeposíláte přes Čína Solo." },
      { title: "Vy a příslušný úřad", text: "Vy podáte vlastní žádost. Úřad posoudí podklady a rozhodne o oprávnění. Překlad ani balíček nejsou povolením k řízení." },
    ],
    questionHeading: "Dotaz před nákupem nebo problém s objednávkou?",
    writeTo: "Napište na",
    questionText:
      "Podrobnosti o agentuře si můžete vyžádat předem. K dotazům nepřikládejte doklady. U chyby překladu koordinujeme opravu, u nedoručení prověření zásilky.",
    remedies: "Pravidla nápravy a odstoupení",
  },
  faq: {
    heading: "Často kladené dotazy",
    lead: "Odpovědi na nejčastější otázky našich zákazníků",
    items: [
      {
        question: "Za co u Čína Solo platím?",
        answer:
          "Za balíček praktického know-how a koordinace překladu. Dostanete průvodce řízením v Číně a instrukce k dalším krokům. My vyřídíme komunikaci o objednávce, z přijaté částky uhradíme překlad partnerské agentuře v Číně a domluvíme dopravu. Náklady na překlad jsou v ceně balíčku; doprava závisí na zvolené variantě. Neplatíte za vydání řidičského průkazu.",
      },
      {
        question: "Kdo překládá a kdo vyřizuje řidičské oprávnění?",
        answer:
          "Překlad vyhotovuje partnerská překladatelská agentura v Číně. Čína Solo koordinuje objednávku, platbu a doručení a poskytuje informačního průvodce. Žádost o oprávnění podáváte sami čínskému úřadu. Čína Solo není státní úřad, nevydává řidičská oprávnění a nezastupuje vás při jejich vydání.",
      },
      {
        question: "Komu platím a kdo mi pomůže s objednávkou?",
        answer:
          "Platbu za balíček přijímá provozovatel Čína Solo Jan Ptáček, IČO 24398489, přes platební bránu Stripe. Z přijaté platby hradí náklady na překlad a zvolenou dopravu agentuře. Dotazy k objednávce a případné problémy řešte přes kontakt@cinasolo.cz. Číslo karty zpracovává Stripe, nikoli Čína Solo.",
      },
      {
        question: "Uvidí Čína Solo můj pas nebo řidičský průkaz?",
        answer:
          "Skeny dokladů nám neposílejte. Podle instrukcí je odešlete přímo agentuře v Číně, která je potřebuje k překladu. Čína Solo je pro vyřízení služby nevyžaduje, nepřekládá a nearchivuje. Pro platbu, komunikaci a doručení pracujeme s kontaktními údaji a stavem objednávky. Neznamená to, že nezpracováváme žádné osobní údaje.",
      },
      {
        question: "Jak zjistím, komu dokumenty posílám?",
        answer:
          "Před odesláním dokladů obdržíte přímý kontakt na zhotovitele v Číně. Podrobnosti o agentuře a požadavcích na podklady si můžete vyžádat už před objednávkou na kontakt@cinasolo.cz; k dotazu nepřikládejte skeny dokladů. Před odesláním zkontrolujte příjemce a seznam požadovaných podkladů.",
      },
      {
        question: "Co zahrnuje cena a co se platí zvlášť?",
        answer:
          "Cena 1 399 Kč zahrnuje průvodce, koordinaci a náklady na překlad agenturou. Doručení po Číně je zdarma, standardní doručení do ČR stojí 1 190 Kč a expresní 1 780 Kč. Celkem tedy zaplatíte 1 399 Kč, 2 589 Kč nebo 3 179 Kč podle doručení. Případné správní poplatky hradíte zvlášť přímo čínskému úřadu.",
      },
      {
        question: "Jak dlouho trvá vyhotovení a doručení?",
        answer:
          "Agentura obvykle vyhotoví překlad za 1–3 pracovní dny od obdržení úplných podkladů. Orientační celková doba včetně překladu je do 6 dnů po Číně, do 18 dnů standardně do ČR a do 10 dnů expresně do ČR. Počítejte s možným zdržením dopravce nebo celního řízení a objednávejte ideálně alespoň 3 týdny před odletem.",
      },
      {
        question: "Zaručuje překlad vydání oprávnění?",
        answer:
          "Ne. Překlad je podklad, nikoli řidičské oprávnění. Před objednávkou si u úřadu, kde budete žádat, ověřte jeho aktuální požadavky na překlad, zhotovitele a ostatní doklady. O přijetí podkladů i vydání oprávnění rozhoduje úřad.",
      },
      {
        question: "Co když je v překladu chyba nebo zásilka nedorazí?",
        answer:
          "Napište na kontakt@cinasolo.cz s číslem objednávky a stručným popisem problému, bez kopií dokladů. Pomůžeme zajistit opravu u agentury nebo prověření zásilky. Způsob nápravy a případné vrácení peněz závisí na povaze problému a vašich zákonných právech; podrobnosti najdete v obchodních podmínkách.",
      },
      {
        question: "Musím si překlad objednat přes Čína Solo?",
        answer:
          "Ne. Naše pomoc je volitelná. Překlad si můžete obstarat samostatně u zhotovitele, který splňuje požadavky příslušného úřadu. Hodnota balíčku Čína Solo spočívá v praktickém průvodci a koordinaci komunikace, platby a doručení.",
      },
    ],
  },
};

const en: typeof cs = {
  title: "Driving in China: guide and licence translation | Čína Solo",
  service: {
    name: "Guide to driving in China and translation coordination",
    description:
      "A practical guide, plus help with ordering, paying for and delivering a licence translation from a Chinese agency. You send your documents straight to the agency. The driving permit is issued by the Chinese authorities.",
    type: "Information guide and translation coordination",
    offer: "Know-how, coordination and the cost of the agency's translation; delivery depends on the option you choose.",
  },
  hero: {
    imageAlt: "Mountain road in China",
    heading: "Get ready to drive",
    headingAccent: "in China.",
    lead: "You get a practical guide and help with ordering the translation of your driving licence. You pay once, and we pay the Chinese agency and arrange delivery. You send your document scans straight to the agency.",
    note: "Čína Solo provides know-how and coordination. The agency does the translation, and you apply for the driving permit yourself at a Chinese vehicle office. The translation alone does not allow you to drive.",
    cta: "See the package and price",
  },
  warning: {
    strong: "The translation is not a permit to drive.",
    text: "The Chinese vehicle office decides whether to accept the translation and issue a permit. Check its current requirements before you order.",
  },
  howItWorks: {
    heading: "How does it work?",
    lead: "We handle the communication and payment, the agency translates, and you stay in control of your documents.",
    steps: [
      {
        title: "One order, one payment",
        description:
          "Choose your delivery and pay for the package. It covers the guide, the coordination and the cost of the translation. We place the order with the agency and pay them for you.",
      },
      {
        title: "The agency translates",
        description:
          "We send you the agency's contact and instructions. You send the scans straight to the agency, which does the translation. We don't ask for copies; we only follow the status of your order.",
      },
      {
        title: "Your translation arrives",
        description:
          "We arrange delivery to the address you chose. The guide prepares you for your visit to the vehicle office, where you apply in person. The office decides whether to issue the permit.",
      },
    ],
  },
  pricing: {
    heading: "What are you ordering?",
    name: "Guide and translation coordination",
    priceNote: "Package price without delivery. Includes the guide, coordination and the agency's translation.",
    features: [
      "A practical guide and instructions to prepare for your trip",
      "Translation of your licence and its vehicle categories by a Chinese agency",
      "Communication with the agency, and its fee paid from your payment",
      "Delivery arranged to the Czech Republic or to an address in China",
    ],
    payment:
      "Čína Solo takes the payment for the package and pays the agency from it. You send your document scans straight to the agency. The permit application, the permit itself and official fees are not included in the price.",
    readFirst: "Before you order, please read the",
    termsLink: "terms",
    and: "and the",
    privacyLink: "privacy information",
    beforeOrder:
      "We deliver only to the Czech Republic and within China. If your licence was not issued in the Czech Republic, email us before you order.",
    deliveryLegend: "Choose your delivery",
    deliveryNote: "Prices on the right include the package and delivery.",
    delivery: {
      CZ_STANDARD: "Standard delivery to the Czech Republic",
      CZ_EXPRESS: "Express delivery to the Czech Republic",
      CN: "Delivery within China",
    },
    shipping: "Delivery",
    freeShipping: "Free delivery",
    total: "Total including delivery",
    cta: "Continue to payment",
    secure: "Secure card payment",
  },
  support: {
    heading: "Who does what",
    roles: [
      { title: "Čína Solo", text: "The guide, communication about your order, taking your payment, paying the agency and arranging delivery. Run by Jan Ptáček, business ID (IČO) 24398489." },
      { title: "The Chinese agency", text: "Receives your documents directly from you and does the translation. Scans of your passport and licence never go through Čína Solo." },
      { title: "You and the vehicle office", text: "You submit your own application. The office reviews your documents and decides on the permit. Neither the translation nor the package is a permit to drive." },
    ],
    questionHeading: "A question before you buy, or a problem with an order?",
    writeTo: "Write to",
    questionText:
      "You can ask for details about the agency in advance. Please don't attach any documents. If there is a mistake in the translation, we arrange a correction. If your parcel doesn't arrive, we have it traced.",
    remedies: "Complaints and withdrawal",
  },
  faq: {
    heading: "Frequently asked questions",
    lead: "Answers to what our customers ask most",
    items: [
      {
        question: "What am I paying Čína Solo for?",
        answer:
          "For a package of practical know-how and translation coordination. You get a guide to driving in China and instructions for the next steps. We handle the communication about your order, pay our partner agency in China for the translation out of your payment, and arrange delivery. The cost of the translation is included in the package price; delivery depends on the option you choose. You are not paying for a driving licence to be issued.",
      },
      {
        question: "Who does the translation, and who handles the driving permit?",
        answer:
          "The translation is done by our partner translation agency in China. Čína Solo coordinates the order, payment and delivery and provides the guide. You apply for the permit yourself at a Chinese vehicle office. Čína Solo is not a government office, does not issue driving permits and does not represent you in the application.",
      },
      {
        question: "Who do I pay, and who helps me with my order?",
        answer:
          "You pay Jan Ptáček, who runs Čína Solo (business ID/IČO 24398489), through the Stripe payment gateway. Your payment covers the agency's translation and the delivery you chose. If you have a question or a problem with your order, write to kontakt@cinasolo.cz. Your card number is processed by Stripe, not by Čína Solo.",
      },
      {
        question: "Will Čína Solo see my passport or driving licence?",
        answer:
          "Please don't send us scans of your documents. Follow the instructions and send them straight to the agency in China, which needs them for the translation. Čína Solo does not need them, translate them or keep them. We do work with your contact details and order status to handle payment, communication and delivery, so we do process some personal data.",
      },
      {
        question: "How do I know who I'm sending my documents to?",
        answer:
          "You get the translator's direct contact in China before you send anything. You can also ask us about the agency and the documents it needs before you order, at kontakt@cinasolo.cz; please don't attach scans to your question. Before you send your documents, check the recipient and the list of what is required.",
      },
      {
        question: "What does the price include, and what is extra?",
        answer:
          "The price of 1,399 CZK covers the guide, the coordination and the agency's translation. Delivery within China is free, standard delivery to the Czech Republic costs 1,190 CZK and express delivery 1,780 CZK. In total you pay 1,399 CZK, 2,589 CZK or 3,179 CZK, depending on delivery. Any official fees are paid separately, directly to the Chinese office.",
      },
      {
        question: "How long do the translation and delivery take?",
        answer:
          "The agency usually finishes the translation within 1–3 working days of receiving all your documents. As a guide, the whole process including translation takes up to 6 days within China, up to 18 days with standard delivery to the Czech Republic and up to 10 days with express delivery. The carrier or customs may cause delays, so it is best to order at least 3 weeks before you fly.",
      },
      {
        question: "Does the translation guarantee that I get a permit?",
        answer:
          "No. The translation is one of the documents you need, not a driving permit. Before you order, check with the office where you will apply what it currently requires for the translation, the translator and the other documents. The office decides whether to accept your documents and issue the permit.",
      },
      {
        question: "What if the translation has a mistake or my parcel doesn't arrive?",
        answer:
          "Write to kontakt@cinasolo.cz with your order number and a short description of the problem, without copies of your documents. We will help you get the translation corrected by the agency or the parcel traced. How it is put right, and whether you get money back, depends on the problem and on your legal rights; the details are in our terms.",
      },
      {
        question: "Do I have to order the translation through Čína Solo?",
        answer:
          "No. Our help is optional. You can get the translation yourself from any translator who meets the requirements of the office where you will apply. What you get from Čína Solo is the practical guide and someone to coordinate the communication, payment and delivery.",
      },
    ],
  },
};

export const home: Record<Language, typeof cs> = { cs, en };
