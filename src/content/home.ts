import type { Language } from "@/lib/i18n";
import type { DeliveryOption } from "@/lib/stripe";

/** `{email}` and `{terms}` in `support` become links on the page. */
const cs = {
  title: "Řízení v Číně: průvodce a překlad řidičáku | Čína Solo",
  service: {
    name: "Průvodce řízením v Číně a zajištění překladu řidičského průkazu",
    description:
      "Chcete v Číně řídit? Zajistíme vám překlad řidičáku od čínské agentury i s doručením a dostanete průvodce v češtině. Oprávnění k řízení vydává čínský úřad.",
    type: "Průvodce a zajištění překladu",
    offer: "Průvodce a překlad řidičského průkazu od čínské agentury. Doprava se platí podle zvoleného doručení.",
  },
  hero: {
    imageAlt: "Horská silnice v Číně",
    heading: "Chcete řídit",
    headingAccent: "v Číně?",
    lead: "Český ani mezinárodní řidičák tam nestačí. Potřebujete dočasné čínské řidičské oprávnění a k žádosti o něj překlad svého řidičáku. Ten vám objednáme u čínské agentury a domluvíme doručení. K tomu dostanete průvodce v češtině.",
    note: "Balíček stojí 1 399 Kč, s doručením do Česka od 2 589 Kč.",
    cta: "Zobrazit balíček a cenu",
  },
  warning: {
    strong: "Samotný překlad k řízení nestačí.",
    text: "Oprávnění vydává čínský úřad a žádáte o něj sami. Nevíte, jestli překlad ve vašem městě uznají? Napište nám ještě před objednávkou.",
  },
  howItWorks: {
    heading: "Jak to funguje?",
    steps: [
      {
        title: "Objednáte a zaplatíte",
        description: "Vyberete doručení a zaplatíte kartou. Agentuře už nic neplatíte.",
      },
      {
        title: "Pošlete doklady agentuře",
        description:
          "E-mailem od nás dostanete kontakt a pokyny. Skeny posíláte rovnou agentuře, my je nevidíme. Překlad bývá hotový za 1–3 pracovní dny.",
      },
      {
        title: "Překlad vám přijde",
        description:
          "Do Česka nebo na adresu v Číně. S ním pak na čínském úřadě požádáte o oprávnění. Jak na to, najdete v průvodci.",
      },
    ],
  },
  pricing: {
    heading: "Co dostanete a kolik to stojí",
    name: "Průvodce a zajištění překladu",
    priceNote: "Bez dopravy. Celkovou cenu uvidíte níže podle doručení.",
    features: [
      "Průvodce v češtině: co si připravit a jak požádat o oprávnění",
      "Překlad řidičáku od čínské agentury, včetně skupin, které máte zapsané",
      "Objednávku a platbu u agentury vyřídíme za vás",
      "Domluvíme doručení do Česka nebo na adresu v Číně",
    ],
    payment: "V ceně není žádost na úřadě ani správní poplatek, který je v Pekingu 10 jüanů.",
    readFirst: "Před objednávkou si přečtěte",
    termsLink: "obchodní podmínky",
    and: "a",
    privacyLink: "informace o osobních údajích",
    /** Shown only where the visitor may expect something the service does not cover. */
    beforeOrder: "",
    deliveryLegend: "Vyberte doručení",
    deliveryNote: "Ceny vpravo zahrnují balíček i dopravu. Doba doručení je orientační a počítá se i s překladem.",
    delivery: {
      CZ_STANDARD: "Standardní doručení do ČR",
      CZ_EXPRESS: "Expresní doručení do ČR",
      CN: "Doručení po Číně",
    } as Record<DeliveryOption, string>,
    deliveryTime: {
      CZ_STANDARD: "do 18 dnů",
      CZ_EXPRESS: "do 10 dnů",
      CN: "do 6 dnů",
    } as Record<DeliveryOption, string>,
    shipping: "Doprava",
    freeShipping: "Doprava zdarma",
    total: "Celkem včetně dopravy",
    cta: "Pokračovat k platbě",
    secure: "Platba kartou přes Stripe",
  },
  support: {
    heading: "Kdo za tím stojí",
    paragraphs: [
      "Jmenuju se Jan Ptáček a provozuju Čínu Solo. Řízení v Číně znám z vlastních cest, třeba na vzdálenější část Velké zdi nebo po provincii Čching-chaj.",
      "S dotazem nebo problémem s objednávkou pište přímo mně na {email}. Jen mi prosím neposílejte skeny dokladů. Jak řeším reklamace a zrušení objednávky, najdete v {terms}.",
    ],
    termsLink: "obchodních podmínkách",
    details: "IČO 24398489 · Nad Okrouhlíkem 2372/14, 182 00 Praha",
  },
  faq: {
    heading: "Často kladené dotazy",
    items: [
      {
        question: "Stačí mi český nebo mezinárodní řidičák?",
        answer:
          "Ne. V pevninské Číně potřebujete dočasné čínské řidičské oprávnění. Vydává ho místní úřad a k žádosti přikládáte překlad svého řidičáku. Celý postup najdete zdarma na stránce Jak řídit v Číně.",
      },
      {
        question: "Za co u vás platím?",
        answer:
          "Za průvodce, za překlad od čínské agentury a za to, že objednávku vyřídíme. Oprávnění vydává úřad a poplatek platíte přímo jemu.",
      },
      {
        question: "Kdo překlad dělá a kdo vydává oprávnění?",
        answer:
          "Překládá agentura v Číně, se kterou spolupracujeme. Podrobnosti o ní vám rádi pošleme i před objednávkou, stačí napsat na kontakt@cinasolo.cz. O oprávnění žádáte sami na čínském úřadě, v tom vás nezastupujeme.",
      },
      {
        question: "Uvidíte můj pas nebo řidičák?",
        answer:
          "Ne. Skeny posíláte rovnou agentuře, kontakt na ni od nás dostanete po zaplacení. My máme jen údaje k objednávce, tedy hlavně jméno, kontakt a adresu pro doručení. Číslo karty zpracuje Stripe.",
      },
      {
        question: "Kolik zaplatím celkem?",
        answer:
          "1 399 Kč s doručením po Číně, 2 589 Kč se standardním doručením do Česka nebo 3 179 Kč s expresním. Zvlášť platíte jen správní poplatek na úřadě.",
      },
      {
        question: "Jak dlouho to trvá?",
        answer:
          "Překlad bývá hotový 1–3 pracovní dny poté, co agentura dostane všechny doklady. I s překladem počítejte do 6 dnů v Číně, do 10 dnů expresem do Česka a do 18 dnů standardně. Zásilka se může zdržet na cestě nebo na celnici, proto objednávejte aspoň 3 týdny před odletem.",
      },
      {
        question: "Mám s překladem oprávnění jisté?",
        answer:
          "Ne. Rozhoduje úřad a požadavky na překlad se můžou město od města lišit. Než si překlad objednáte, ověřte si je u úřadu nebo nám napište, kde budete žádat.",
      },
      {
        question: "Co když je v překladu chyba nebo zásilka nedorazí?",
        answer:
          "Napište na kontakt@cinasolo.cz a přidejte číslo objednávky. Chybu budeme řešit s agenturou, ztracenou zásilku s dopravcem. Kdy máte nárok na vrácení peněz, najdete v obchodních podmínkách.",
      },
      {
        question: "Můžu si překlad zařídit bez vás?",
        answer:
          "Ano. Potřebujete agenturu, jejíž překlad váš úřad uzná. U nás platíte za to, že ji nemusíte hledat a domlouvat se s ní sami.",
      },
    ],
  },
};

const en: typeof cs = {
  title: "Driving in China: guide and licence translation | Čína Solo",
  service: {
    name: "Guide to driving in China and driving licence translation service",
    description:
      "Want to drive in China? We arrange a translation of your driving licence by a Chinese agency, including delivery, and you get a guide. The driving permit is issued by the Chinese authorities.",
    type: "Guide and translation arrangement",
    offer: "A guide and a driving licence translation by a Chinese agency. Delivery is charged by the option you choose.",
  },
  hero: {
    imageAlt: "Mountain road in China",
    heading: "Want to drive",
    headingAccent: "in China?",
    lead: "A foreign licence or an international driving permit is generally not enough there. You need a provisional Chinese driving permit, and you need a translation of your licence to apply for it. We order the translation from a Chinese agency and have it delivered to you. You also get a guide.",
    note: "The package costs 1,399 CZK, or from 2,589 CZK with delivery to the Czech Republic.",
    cta: "See the package and price",
  },
  warning: {
    strong: "The translation alone is not enough to drive.",
    text: "A Chinese vehicle office issues the permit, and you apply for it yourself. Not sure if the office in your city will accept the translation? Write to us before you order.",
  },
  howItWorks: {
    heading: "How does it work?",
    steps: [
      {
        title: "You order and pay",
        description: "Choose your delivery and pay by card. You don't pay the agency anything extra.",
      },
      {
        title: "You send your documents to the agency",
        description:
          "We email you the agency's contact details and instructions. You send the scans straight to the agency, so we never see them. The translation is usually ready in 1–3 working days.",
      },
      {
        title: "Your translation arrives",
        description:
          "We have it sent to the Czech Republic or to an address in China. You then take it to a Chinese vehicle office and apply for the permit. The guide shows you how.",
      },
    ],
  },
  pricing: {
    heading: "What you get and what it costs",
    name: "Guide and translation service",
    priceNote: "Without delivery. You can see the total for each delivery option below.",
    features: [
      "A guide: what to prepare and how to apply for the permit",
      "Translation of your licence by a Chinese agency, including your vehicle categories",
      "We handle the order and the payment to the agency for you",
      "We arrange delivery to the Czech Republic or to an address in China",
    ],
    payment: "The price does not include applying for the permit or the official fee, which is 10 yuan in Beijing.",
    readFirst: "Before you order, please read the",
    termsLink: "terms",
    and: "and the",
    privacyLink: "privacy information",
    beforeOrder:
      "We deliver only to the Czech Republic and within China. If your licence was not issued in the Czech Republic, email us before you order.",
    deliveryLegend: "Choose your delivery",
    deliveryNote: "Prices on the right include the package and delivery. Delivery times are estimates and include the translation.",
    delivery: {
      CZ_STANDARD: "Standard delivery to the Czech Republic",
      CZ_EXPRESS: "Express delivery to the Czech Republic",
      CN: "Delivery within China",
    },
    deliveryTime: {
      CZ_STANDARD: "up to 18 days",
      CZ_EXPRESS: "up to 10 days",
      CN: "up to 6 days",
    },
    shipping: "Delivery",
    freeShipping: "Free delivery",
    total: "Total including delivery",
    cta: "Continue to payment",
    secure: "Card payment through Stripe",
  },
  support: {
    heading: "Who is behind Čína Solo",
    paragraphs: [
      "My name is Jan Ptáček and I run Čína Solo. I have driven in China myself, for example to a more remote part of the Great Wall and around Qinghai province.",
      "If you have a question or a problem with your order, write to me directly at {email}. Please just don't send me scans of your documents. The {terms} explain how I handle complaints and cancellations.",
    ],
    termsLink: "terms",
    details: "Business ID (IČO) 24398489 · Nad Okrouhlíkem 2372/14, 182 00 Prague, Czech Republic",
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is my own licence or an international driving permit enough?",
        answer:
          "Generally not. In mainland China you need a provisional Chinese driving permit. The local vehicle office issues it, and your application must include a translation of your licence. A few countries, such as France and Serbia, have agreements with China, so other rules may apply there. You can read the whole procedure for free on the Driving in China page.",
      },
      {
        question: "What am I paying you for?",
        answer:
          "For the guide, the translation by a Chinese agency and our work in handling the order. The vehicle office issues the permit, and you pay its fee there.",
      },
      {
        question: "Who does the translation, and who issues the permit?",
        answer:
          "An agency in China that we work with does the translation. If you want to know more about it before you order, write to kontakt@cinasolo.cz. You apply for the permit yourself at a Chinese vehicle office. We don't represent you there.",
      },
      {
        question: "Will you see my passport or driving licence?",
        answer:
          "No. You send the scans straight to the agency, and we give you its contact details after you pay. We only have your order details, mainly your name, contact details and delivery address. Stripe processes your card number.",
      },
      {
        question: "How much will I pay in total?",
        answer:
          "1,399 CZK with delivery within China, 2,589 CZK with standard delivery to the Czech Republic or 3,179 CZK with express delivery. The only extra is the official fee at the office.",
      },
      {
        question: "How long does it take?",
        answer:
          "The translation is usually ready 1–3 working days after the agency receives all your documents. Including the translation, allow up to 6 days within China, up to 10 days to the Czech Republic with express delivery and up to 18 days with standard delivery. Parcels can be held up on the way or at customs, so order at least 3 weeks before you fly.",
      },
      {
        question: "Does the translation guarantee that I get the permit?",
        answer:
          "No. The office decides, and the requirements for translations can differ from city to city. Before you order, check with the office, or write to us and tell us where you will apply.",
      },
      {
        question: "What if the translation has a mistake or my parcel doesn't arrive?",
        answer:
          "Write to kontakt@cinasolo.cz and include your order number. We will sort out a mistake with the agency and a lost parcel with the carrier. The terms explain when you are entitled to a refund.",
      },
      {
        question: "Can I arrange the translation without you?",
        answer:
          "Yes. You need an agency whose translation your office accepts. What you pay us for is not having to find one and deal with it yourself.",
      },
    ],
  },
};

export const home: Record<Language, typeof cs> = { cs, en };
