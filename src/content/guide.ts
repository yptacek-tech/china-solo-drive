import type { Language } from "@/lib/i18n";

const cs = {
  title: "Jak se připravit na řízení v Číně | Čína Solo",
  description: "Překlad řidičského průkazu, potřebné podklady a kde podat žádost o dočasné oprávnění. Přehled podle oficiálních pokynů pro Peking.",
  back: "Zpět na úvod",
  heading: "Jak se připravit na řízení v Číně",
  lead: "S českým řidičákem si v Číně auto nepůjčíte, potřebujete místní oprávnění. Na krátkou cestu se žádá o dočasné čínské řidičské oprávnění a k žádosti přikládáte překlad řidičáku.",
  start: {
    heading: "Začněte místem, kde budete žádat",
    text: "O oprávnění k řízení půjčeného auta se žádá ve městě, kde sídlí půjčovna. Než si objednáte překlad, ověřte si, čí překlad tamní úřad uznává, jaké další doklady chce a kdy má otevřeno. Níže popisujeme postup v Pekingu. Jinde se může lišit.",
    link: "Oficiální pokyny pro dočasné oprávnění v Pekingu",
    checked: "Ověřeno",
    checkedDate: "30. prosince 2026",
    checkedNote: "Před cestou zkontrolujte aktuální znění.",
  },
  sections: [
    {
      heading: "Jaké oprávnění potřebujete",
      list: [] as string[],
      paragraphs: [
        "Na krátký pobyt vám stačí dočasné čínské řidičské oprávnění. Za jízdy ho mějte u sebe spolu s českým řidičákem a jeho překladem. Samotný řidičák ani překlad ho nenahradí.",
        "V Pekingu platí tři měsíce. Pokud máte povolený delší pobyt, může platit stejně dlouho jako on, nejvýš ale jeden rok.",
        "Půjčit si můžete osobní auto s manuální převodovkou (čínská kategorie C1) nebo s automatem (C2). Na jiná vozidla nebo dlouhodobý pobyt se zeptejte přímo úřadu.",
      ],
    },
    {
      heading: "Co chce úřad v Pekingu",
      list: [
        "Platný pas a doklad o povoleném pobytu. Pokyny počítají i s bezvízovým vstupem.",
        "Český řidičák a jeho čínský překlad od překladatelské agentury, nebo překlad ověřený notářem.",
        "Dvě aktuální barevné průkazové fotky velikosti 1 palec, zepředu, bez pokrývky hlavy a na bílém pozadí.",
        "Lékařské potvrzení k žádosti pro osobní auto nebo motorku nepotřebujete.",
      ],
      paragraphs: [
        "Pro řidiče od 70 let platí zvláštní podmínky. Úplný seznam najdete v oficiálních pokynech.",
      ],
    },
    {
      heading: "Návštěva úřadu, čas a poplatek",
      list: [],
      paragraphs: [
        "V Pekingu můžete žádat na úřadu správy vozidel a jeho pobočkách, na letišti Capital (terminál 3), na letišti Daxing a v Beijing Government Service Center. Předem si ověřte, že má pracoviště otevřeno.",
        "Úřad má na vyřízení tři pracovní dny, takže nepočítejte s tím, že oprávnění dostanete na počkání. Než ho vydá, čeká vás školení o čínských pravidlech provozu. Poplatek je 10 jüanů a platíte ho přímo na úřadě.",
      ],
    },
  ],
  offer: {
    heading: "Chcete pomoc s přípravou a překladem?",
    text: "Objednáme vám překlad řidičáku u čínské agentury, domluvíme doručení a pošleme průvodce v češtině. O oprávnění pak na úřadě požádáte sami.",
    cta: "Prohlédnout balíček a cenu",
  },
};

const en: typeof cs = {
  title: "How to prepare for driving in China | Čína Solo",
  description: "Licence translation, the documents you need and where to apply for a temporary driving permit. Based on the official instructions for Beijing.",
  back: "Back to home",
  heading: "How to prepare for driving in China",
  lead: "To drive a rental car in China with a Czech or other foreign licence, you generally need a local permit. For a short stay, Beijing's instructions let you apply for a provisional driving permit. A translation of your driving licence is one of the documents you need for the application.",
  start: {
    heading: "Start with where you will apply",
    text: "You apply for a permit to drive a rental car in the city where the rental company is based. Before you order a translation, check whose translations the office there accepts, what other documents it wants and when it is open. Below we describe the procedure in Beijing. Other cities may do things differently.",
    link: "Official instructions for the provisional permit in Beijing",
    checked: "Checked on",
    checkedDate: "30 December 2026",
    checkedNote: "Look at the current version before you travel.",
  },
  sections: [
    {
      heading: "Which permit you need",
      list: [],
      paragraphs: [
        "For a short stay, a provisional Chinese driving permit is what you need. Carry it with your own licence and its translation whenever you drive. Neither the licence nor the translation replaces it.",
        "In Beijing it is valid for three months. If you are allowed to stay longer, it can match your stay, up to one year at most. If your licence is from a country that has an agreement with China, such as France or Serbia, check which rules apply to you.",
        "You can rent a car with a manual gearbox (Chinese category C1) or an automatic (C2). For other vehicles or a long-term stay, ask the office directly.",
      ],
    },
    {
      heading: "Documents required by the Beijing office",
      list: [
        "A valid entry document, usually your passport, and proof that you are allowed to stay. The instructions also cover visa-free entry.",
        "Your driving licence and, if it is not in Chinese, a Chinese translation from a translation agency or a notarised translation.",
        "Two recent one-inch colour photos, taken from the front, without a hat and against a plain white background.",
        "You don't need a medical certificate if you apply for a car or a motorcycle.",
      ],
      paragraphs: [
        "Special conditions apply to drivers aged 70 and over. The official instructions have the full list.",
      ],
    },
    {
      heading: "Visiting the office, time and fee",
      list: [],
      paragraphs: [
        "Beijing's instructions list the Vehicle Administration Office and its branches, the desks at Beijing Capital Airport (Terminal 3) and Daxing Airport, and the Beijing Government Service Center. Check that the desk is open before you go.",
        "The office has three working days to process your application, so don't count on getting the permit while you wait. Before it is issued, there is a briefing on Chinese traffic rules. The fee is 10 yuan, and you pay it directly at the office.",
      ],
    },
  ],
  offer: {
    heading: "Would you like help with the preparation and translation?",
    text: "We order the translation of your licence from a Chinese agency, arrange delivery and send you a guide. You then apply for the permit at the office yourself.",
    cta: "See the package and price",
  },
};

export const guide: Record<Language, typeof cs> = { cs, en };
