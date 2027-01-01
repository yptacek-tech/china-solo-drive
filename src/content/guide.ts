import type { Language } from "@/lib/i18n";

const cs = {
  title: "Jak se připravit na řízení v Číně | Čína Solo",
  description: "Překlad řidičského průkazu, potřebné podklady a kde podat žádost o dočasné oprávnění. Přehled podle oficiálních pokynů pro Peking.",
  back: "Zpět na úvod",
  heading: "Jak se připravit na řízení v Číně",
  lead: "Chcete-li v Číně řídit pronajaté auto s českým řidičským průkazem, potřebujete místní oprávnění. Pro krátkodobý pobyt můžete podle pekingských pokynů požádat o dočasné čínské oprávnění. Překlad řidičského průkazu je jedním z podkladů k žádosti.",
  start: {
    heading: "Začněte místem, kde budete žádat",
    text: "Ještě před objednávkou překladu si ověřte požadavky konkrétního úřadu: přijímaný formát překladu a zhotovitele, další dokumenty, úřední hodiny a postup pro váš pobyt. Níže uvedené údaje vycházejí z pekingských pokynů; nejde o příslib stejného postupu ve všech městech.",
    link: "Oficiální pokyny pro dočasné oprávnění v Pekingu",
    checked: "Ověřeno",
    checkedDate: "26. prosince 2026",
    checkedNote: "Před cestou zkontrolujte aktuální znění.",
  },
  sections: [
    {
      heading: "Jaké oprávnění potřebujete",
      list: [] as string[],
      paragraphs: [
        "Pro krátkodobý pobyt se zahraničním řidičským průkazem lze podle pekingského úřadu žádat o dočasné čínské oprávnění. Samotný zahraniční průkaz ani jeho překlad tento dokument nenahrazují.",
        "Pekingské pokyny uvádějí platnost tři měsíce; při povoleném pobytu delším než tři měsíce může platnost odpovídat pobytu, nejvýše však jeden rok. Rozsah a platnost určí úřad podle konkrétní žádosti.",
        "Pro pronájem auta pekingské pokyny uvádějí kategorie C1 a C2. Pro jiné typy vozidel či dlouhodobý pobyt si nechte potvrdit odpovídající postup.",
      ],
    },
    {
      heading: "Podklady podle pekingského úřadu",
      list: [
        "Platný vstupní doklad, zpravidla pas, a doklad o oprávněném pobytu; pokyny počítají také s bezvízovým vstupem.",
        "Zahraniční řidičský průkaz a, není-li v čínštině, čínský překlad od překladatelské agentury nebo notářsky ověřený překlad. Vhodnost konkrétního zhotovitele ověřte u úřadu.",
        "Dvě aktuální barevné průkazové fotografie formátu 1 palec, zepředu, bez pokrývky hlavy a s jednolitým bílým pozadím podle pekingských parametrů.",
        "Další podklady podle vozidla a situace. Dočasní návštěvníci žádající pro malé osobní vozy či motocykly jsou podle těchto pokynů osvobozeni od předložení potvrzení o zdravotním stavu.",
      ],
      paragraphs: [
        "Tento přehled nenahrazuje úplný seznam podmínek v oficiálních pokynech, včetně věku, zdravotní způsobilosti a případných omezení.",
      ],
    },
    {
      heading: "Návštěva úřadu, čas a poplatek",
      list: [],
      paragraphs: [
        "Pokyny pro Peking uvádějí úřad správy vozidel a jeho pobočky, pracoviště na letišti Beijing Capital (terminál 3), letišti Daxing a Beijing Government Service Center. Dostupnost a otevírací dobu pracoviště zkontrolujte před cestou.",
        "Oficiální doba vyřízení je do tří pracovních dnů od přijetí žádosti. Vyřízení na počkání nelze slíbit. Uvedený správní poplatek je 10 jüanů za oprávnění a hradí se přímo úřadu, odděleně od našeho balíčku.",
      ],
    },
  ],
  offer: {
    heading: "Chcete pomoc s přípravou a překladem?",
    text: "Čína Solo poskytne průvodce a koordinuje objednávku, úhradu agentury a doručení. Překlad vyhotoví agentura; doklady odešlete přímo jí. Žádost podáváte sami a o výsledku rozhoduje úřad.",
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
    text: "Before you order a translation, check what your particular office requires: which translation format and translators it accepts, what other documents it wants, its opening hours and the procedure for your type of stay. The information below comes from Beijing's instructions. Other cities may do things differently.",
    link: "Official instructions for the provisional permit in Beijing",
    checked: "Checked on",
    checkedDate: "26 December 2026",
    checkedNote: "Look at the current version before you travel.",
  },
  sections: [
    {
      heading: "Which permit you need",
      list: [],
      paragraphs: [
        "If you have a foreign licence and are staying for a short time, the Beijing office lets you apply for a provisional driving permit. Neither your foreign licence nor its translation replaces this document.",
        "Beijing's instructions give a validity of three months. If you are allowed to stay longer than three months, the permit can match your stay, up to one year at most. The office decides what the permit covers and how long it lasts. If your licence is from a country that has an agreement with China, such as France or Serbia, check which rules apply to you.",
        "For rental cars, Beijing's instructions list categories C1 and C2. For other vehicles or a long-term stay, ask the office to confirm the right procedure.",
      ],
    },
    {
      heading: "Documents required by the Beijing office",
      list: [
        "A valid entry document, usually your passport, and proof that you are allowed to stay. The instructions also cover visa-free entry.",
        "Your foreign driving licence and, if it is not in Chinese, a Chinese translation from a translation agency or a notarised translation. Check with the office that it accepts the translator you plan to use.",
        "Two recent one-inch colour photos, taken from the front, without a hat and against a plain white background.",
        "Other documents depending on the vehicle and your situation. Under these instructions, temporary visitors applying for small cars or motorcycles do not need a medical certificate.",
      ],
      paragraphs: [
        "This is an overview. The official instructions have the full list of conditions, including age, health and any restrictions.",
      ],
    },
    {
      heading: "Visiting the office, time and fee",
      list: [],
      paragraphs: [
        "Beijing's instructions list the Vehicle Administration Office and its branches, the desks at Beijing Capital Airport (Terminal 3) and Daxing Airport, and the Beijing Government Service Center. Check that the desk is open before you go.",
        "The official processing time is up to three working days after your application is accepted. Don't count on getting the permit while you wait. The fee is 10 yuan per permit. You pay it directly to the office, separately from our package.",
      ],
    },
  ],
  offer: {
    heading: "Would you like help with the preparation and translation?",
    text: "Čína Solo gives you a guide and takes care of the order, the payment to the agency and the delivery. The agency does the translation, and you send your documents straight to them. You apply yourself, and the office decides.",
    cta: "See the package and price",
  },
};

export const guide: Record<Language, typeof cs> = { cs, en };
