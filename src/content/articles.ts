import type { Language } from "@/lib/i18n";

/** Blog articles, newest first. Each one is also a page in `routes`, in both languages. */
export const articlePages = ["roadTrips", "hainan"] as const;
export type ArticlePage = typeof articlePages[number];

export const articleDates: Record<ArticlePage, string> = { roadTrips: "2027-01-01", hainan: "2027-01-01" };

interface Section {
  heading: string;
  /** Distance, length and season in one line, if the section describes a route. */
  facts?: string;
  intro?: string;
  steps?: { label: string; text: string }[];
  paragraphs: string[];
}

interface Article {
  title: string;
  excerpt: string;
  lead: string;
  sections: Section[];
}

interface Articles extends Record<ArticlePage, Article> {
  back: string;
  /** `{hainan}`, `{guide}` and `{permit}` in the paragraphs become links with these texts. */
  links: { hainan: string; guide: string; permit: string };
}

const cs: Articles = {
  back: "Zpět na blog",
  links: { hainan: "Chaj-nan autem", guide: "Jak řídit v Číně", permit: "přehled v China Daily" },
  roadTrips: {
    title: "Kam v Číně autem: pět tras a jedno velké ne",
    excerpt: "Od jednodenního výletu k Velké zdi po deset dní v Jün-nanu. Kolik je to kilometrů, kdy jet a kam cizinec sám nesmí.",
    lead: "Mezi velkými městy je v Číně nejlepší vlak. Auto se vyplatí tam, kde vlak končí. Vybrali jsme pět tras, od jednodenního výletu po deset dní.",
    sections: [
      {
        heading: "Velká zeď u Gubeikou",
        facts: "Z Pekingu asi 140 km jedním směrem · 1 až 2 dny · jaro nebo podzim",
        paragraphs: ["Nejkratší cesta z výběru. Za dvě až tři hodiny jste u zdi, kterou nikdo neopravoval. Nečekejte zábradlí ani lanovku a vezměte si pevné boty."],
      },
      {
        heading: "Kuej-lin, Jang-šuo a rýžové terasy Lung-ťi",
        facts: "Asi 170 km · 3 až 4 dny · mimo říjnové svátky",
        paragraphs: ["Krasové kopce podél řeky Li znáte z dvacetijüanové bankovky. Z Kuej-linu do Jang-šuo je to po silnici 70 až 80 km. Terasy Lung-ťi leží na opačnou stranu, 80 až 95 km od Kuej-linu, a poslední úsek je úzký a prudký. Vyplatí se proto přespat na obou místech."],
      },
      {
        heading: "Pohoří Chuang-šan",
        facts: "Ze Šanghaje asi 430 km jedním směrem · 3 až 4 dny · mimo říjnové svátky",
        paragraphs: ["Žulové štíty a borovice, které vypadají jako ze staré čínské malby. Ze Šanghaje počítejte s pěti až šesti hodinami po dálnici. Auto necháte pod horou a nahoru jede lanovka."],
      },
      {
        heading: "Chaj-nan kolem dokola",
        facts: "988 km · 7 dní · říjen až březen",
        paragraphs: ["Moře, palmy a silnice kolem celého ostrova. Podrobnosti najdete v článku {hainan}."],
      },
      {
        heading: "Jün-nan: Kchun-ming, Ta-li, Li-ťiang a Šangri-La",
        facts: "Asi 700 km · 8 až 10 dní · mimo deštivé období od června do září",
        paragraphs: [
          "Z Kchun-mingu přes staré město Ta-li do Li-ťiangu a dál na okraj Tibetské plošiny. Asi 60 km za Li-ťiangem je Soutěska skákajícího tygra, od řeky k vrcholkům má přes 3 700 metrů. V létě tu po deštích padají kameny. Naposledy kvůli tomu soutěsku zavřeli na konci července 2026, takže si před cestou ověřte, že je otevřená.",
          "Kde v Jün-nanu cizincům vydají dočasné oprávnění, si zjistěte ještě před koupí letenky.",
        ],
      },
      {
        heading: "Tibet na vlastní pěst ne",
        paragraphs: ["Do Tibetské autonomní oblasti cizinec sám autem nesmí. Potřebuje zvláštní povolení a zájezd s licencovanou kanceláří. Omezení pro cizince platí i jinde, třeba v části provincie Čching-chaj. Na každé místo mimo hlavní trasy se proto předem zeptejte."],
      },
      {
        heading: "Co mají všechny trasy společné",
        paragraphs: ["O dočasné oprávnění žádáte ve městě, kde sídlí vaše půjčovna. Nejdřív si tedy vyberte trasu, pak půjčovnu a nakonec se zeptejte místního úřadu, co přesně chce. Jak to chodí v Pekingu, popisujeme na stránce {guide}."],
      },
    ],
  },
  hainan: {
    title: "Chaj-nan autem: tisíc kilometrů kolem ostrova",
    excerpt: "Pobřežní silnice kolem tropického ostrova na jihu Číny. Kudy jet, kdy jet a jak na dočasné oprávnění.",
    lead: "Chaj-nan je tropický ostrov na jihu Číny. Kolem něj vede pobřežní silnice dlouhá 988 km a prochází všemi dvanácti městy a okresy u moře. Na první řízení v Číně je to rozumná volba: ostrov objedete dokola a o dočasné oprávnění se tu dá zažádat i přes internet.",
    sections: [
      {
        heading: "Kudy jet",
        intro: "Většina lidí začíná v Chaj-kchou na severu, kde stojí za procházku staré ulice s podloubím. Po směru hodinových ručiček pak trasa vede takhle:",
        steps: [
          { label: "Východ:", text: "Wen-čchang, rybářský přístav Tchan-men, Wan-ning a Ling-šuej s mangrovy." },
          { label: "Jih:", text: "San-ja, nejznámější plážové letovisko v Číně. Čekejte víc lidí a vyšší ceny." },
          { label: "Západ:", text: "Le-tung, Tung-fang a Čchang-ťiang. Slunce tu zapadá do moře." },
          { label: "Severozápad:", text: "sopečné pobřeží u Tan-čou a stará rybářská vesnice v okrese Lin-kao." },
        ],
        paragraphs: ["Při sedmi dnech vychází průměrně 140 km denně. Když máte jen tři nebo čtyři dny, projeďte východní pobřeží z Chaj-kchou do San-ji a zeptejte se půjčovny, jestli můžete auto vrátit tam. Mnoho čínských půjčoven to na ostrově umožňuje."],
      },
      {
        heading: "Kdy jet",
        paragraphs: ["Od října do března. Vynechte první říjnový týden a čínský Nový rok, kdy mají v Číně všichni volno a ceny letí nahoru."],
      },
      {
        heading: "Řidičák a auto",
        paragraphs: [
          "Pro dočasné oprávnění potřebujete pas, český řidičák s ověřeným čínským překladem a dvě fotografie. Zažádat můžete online, na kontaktních místech tam, kde se na ostrov vstupuje ze zahraničí, nebo na dopravním úřadě. Při krátkém pobytu platí tři měsíce a poplatek je 10 jüanů. Podrobnosti má {permit} (anglicky). Než si překlad objednáte, ověřte si, že postup stále platí a čí překlad úřad uznává.",
          "Při řízení mějte u sebe oprávnění, český řidičák i jeho překlad. Čínské předpisy chtějí všechny tři najednou.",
          "Auta půjčují velké čínské firmy CAR Inc. a eHi. Než zaplatíte, ověřte si, že berou cizince s dočasným oprávněním a jakou kartou jde složit kauci. Dálnice jsou na ostrově bez mýta.",
        ],
      },
    ],
  },
};

const en: Articles = {
  back: "Back to the blog",
  links: { hainan: "Around Hainan by car", guide: "Driving in China", permit: "China Daily has an overview" },
  roadTrips: {
    title: "Where to drive in China: five routes and one big no",
    excerpt: "From a day trip to the Great Wall to ten days in Yunnan. How far it is, when to go and where foreigners can't drive on their own.",
    lead: "Between China's big cities, the train is best. A car is worth it where the train line ends. We picked five routes, from a day trip to ten days.",
    sections: [
      {
        heading: "The Great Wall at Gubeikou",
        facts: "About 140 km each way from Beijing · 1 to 2 days · spring or autumn",
        paragraphs: ["The shortest trip on the list. In two to three hours you are at a stretch of wall that nobody has restored. Don't expect handrails or a cable car, and wear sturdy shoes."],
      },
      {
        heading: "Guilin, Yangshuo and the Longji rice terraces",
        facts: "About 170 km · 3 to 4 days · avoid the October holidays",
        paragraphs: ["The karst hills along the Li River are on the 20-yuan note. Yangshuo is 70 to 80 km from Guilin by road. The Longji terraces are in the opposite direction, 80 to 95 km from Guilin, and the last stretch is narrow and steep. It is worth staying a night in both places."],
      },
      {
        heading: "Huangshan, the Yellow Mountains",
        facts: "About 430 km each way from Shanghai · 3 to 4 days · avoid the October holidays",
        paragraphs: ["Granite peaks and pine trees that look like an old Chinese painting. Allow five to six hours on the motorway from Shanghai. You leave the car at the foot of the mountain and take a cable car up."],
      },
      {
        heading: "All the way around Hainan",
        facts: "988 km · 7 days · October to March",
        paragraphs: ["Sea, palm trees and a road around the whole island. You will find the details in {hainan}."],
      },
      {
        heading: "Yunnan: Kunming, Dali, Lijiang and Shangri-La",
        facts: "About 700 km · 8 to 10 days · avoid the rainy season from June to September",
        paragraphs: [
          "From Kunming through the old town of Dali to Lijiang, then on to the edge of the Tibetan Plateau. Tiger Leaping Gorge is about 60 km past Lijiang and measures more than 3,700 metres from the river to the peaks. Rocks can fall here after summer rain. That closed the gorge at the end of July 2026, so check that it is open before you go.",
          "Find out where in Yunnan foreigners can get the provisional permit before you buy a flight.",
        ],
      },
      {
        heading: "Tibet on your own: no",
        paragraphs: ["Foreigners can't drive into the Tibet Autonomous Region on their own. You need a special permit and a tour with a licensed agency. There are restrictions for foreigners elsewhere too, for example in parts of Qinghai province. Ask in advance about any place off the main routes."],
      },
      {
        heading: "What all the routes have in common",
        paragraphs: ["You apply for the provisional permit in the city where your rental company is based. So choose the route first, then the rental company, and then ask the local office exactly what it wants. We describe how it works in Beijing on the page {guide}."],
      },
    ],
  },
  hainan: {
    title: "Around Hainan by car: a thousand kilometres by the sea",
    excerpt: "The coastal road around a tropical island in the south of China. Which way to go, when to go and how to get the provisional permit.",
    lead: "Hainan is a tropical island in the south of China. A coastal road 988 km long runs around it, through all twelve cities and counties by the sea. It is a sensible choice for your first drive in China: the route is a simple loop, and you can apply for the provisional permit online.",
    sections: [
      {
        heading: "Which way to go",
        intro: "Most people start in Haikou in the north, where the old arcaded streets are worth a walk. Going clockwise, the route looks like this:",
        steps: [
          { label: "East:", text: "Wenchang, the fishing port of Tanmen, Wanning, and Lingshui with its mangroves." },
          { label: "South:", text: "Sanya, the best-known beach resort in China. Expect more people and higher prices." },
          { label: "West:", text: "Ledong, Dongfang and Changjiang. Here the sun sets over the sea." },
          { label: "North-west:", text: "the volcanic coast near Danzhou and an old fishing village in Lingao county." },
        ],
        paragraphs: ["Over seven days that is an average of 140 km a day. If you only have three or four days, drive the east coast from Haikou to Sanya and ask the rental company whether you can return the car there. Many Chinese rental companies allow this on the island."],
      },
      {
        heading: "When to go",
        paragraphs: ["From October to March. Skip the first week of October and Chinese New Year, when all of China is on holiday and prices shoot up."],
      },
      {
        heading: "Your licence and the car",
        paragraphs: [
          "For the provisional permit you need your passport, your driving licence with a certified Chinese translation and two photos. You can apply online, at service points where you enter the island from abroad, or at the traffic office. For a short stay it is valid for three months, and the fee is 10 yuan. {permit} in English. Before you order a translation, check that the procedure is still the same and whose translations the office accepts.",
          "When you drive, carry the permit, your own licence and its translation. Chinese rules require all three together.",
          "The large Chinese companies CAR Inc. and eHi rent out cars. Before you pay, check that they accept foreigners with a provisional permit and which card you can use for the deposit. Motorways on the island are toll-free.",
        ],
      },
    ],
  },
};

export const articles: Record<Language, Articles> = { cs, en };
