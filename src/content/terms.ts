import type { Language } from "@/lib/i18n";

type TermsSection = {
  heading: string;
  /** Bullet points shown before the paragraphs. */
  list?: string[];
  paragraphs: string[];
};

type TermsContent = {
  title: string;
  heading: string;
  /** Shown under the heading; empty for the Czech original. */
  translationNote: string;
  sections: TermsSection[];
  privacyLink: string;
  disputesLink: string;
  template: { label: string; text: string; /** index of the section that ends with it */ after: number };
  updated: string;
};

/** `{privacy}` and `{disputes}` become links on the page. */
const cs: TermsContent = {
  title: "Obchodní podmínky | Čína Solo",
  heading: "Obchodní podmínky",
  translationNote: "",
  sections: [
    {
      heading: "1. Provozovatel a role Čína Solo",
      paragraphs: [
        "Čína Solo provozuje Jan Ptáček, IČO 24398489, Nad Okrouhlíkem 2372/14, 182 00 Praha, Česká republika, e-mail kontakt@cinasolo.cz (dále „Koordinátor“). Objednatel balíčku je dále označen jako „Klient“.",
        "Koordinátor poskytuje praktické informační know-how a koordinaci objednávky překladu u agentury v Číně. Není překladatelem, čínským úřadem ani vydavatelem řidičských oprávnění. Nepodává za Klienta žádost a nezastupuje jej při správním řízení. Překlad vyhotovuje čínská překladatelská agentura (dále „Agentura“).",
      ],
    },
    {
      heading: "2. Co zahrnuje objednávka",
      list: [
        "Praktického průvodce a instrukce k přípravě na řízení v Číně.",
        "Komunikaci s Agenturou o objednávce a předání přímého kontaktu Klientovi.",
        "Úhradu nákladů na překlad Agentuře z přijaté platby Klienta.",
        "Koordinaci vyhotovení a dopravy překladu podle zvolené varianty.",
      ],
      paragraphs: [
        "Cena není poplatkem za řidičské oprávnění. Překlad sám o sobě k řízení neopravňuje. Aktuální požadavky na překlad a ostatní doklady si Klient před objednáním ověří u úřadu, kde bude žádat. O přijetí podkladů a vydání oprávnění rozhoduje výhradně tento úřad.",
      ],
    },
    {
      heading: "3. Objednávka, platba a cena",
      paragraphs: [
        "Klient objedná balíček prostřednictvím platebního odkazu na webu. Smlouva o informační a koordinační službě se uzavírá s Koordinátorem, který přijímá platbu přes Stripe a z přijaté částky hradí Agentuře překlad a příslušnou dopravu. Tím se z Koordinátora nestává zhotovitel překladu.",
        "Cena balíčku je 1 399 Kč včetně know-how, koordinace a nákladů na překlad. Doručení po Číně stojí 0 Kč, standardní doručení do ČR 1 190 Kč a expresní do ČR 1 780 Kč. Celková cena je tedy 1 399 Kč, 2 589 Kč nebo 3 179 Kč podle vybrané dopravy a je uvedena před zaplacením. Koordinátor není plátcem DPH. Případné správní poplatky hradí Klient přímo úřadu.",
      ],
    },
    {
      heading: "4. Podklady zasíláte přímo Agentuře",
      paragraphs: [
        "Po potvrzení platby obdrží Klient instrukce a kontakt na Agenturu. Podrobnosti o zhotoviteli může vyžádat i před objednávkou. Skeny pasu a řidičského průkazu zasílá Klient přímo Agentuře, nikoli Koordinátorovi. Před odesláním si ověří identitu příjemce, potřebné podklady a jeho pravidla zpracování údajů.",
        "Koordinátor skeny nevyžaduje a nearchivuje. Pro komunikaci, platbu a doručení zpracovává kontaktní, doručovací a objednávkové údaje podle {privacy}. Skeny nepřikládejte ani k dotazům či reklamacím adresovaným Koordinátorovi.",
      ],
    },
    {
      heading: "5. Vyhotovení a doprava",
      paragraphs: [
        "Obvyklá doba vyhotovení je 1–3 pracovní dny od obdržení úplných podkladů Agenturou. Orientační celkové lhůty včetně překladu jsou do 6 dnů po Číně, do 18 dnů standardně do ČR a do 10 dnů expresně do ČR. Nejde o zaručené lhůty; dopravu může prodloužit dopravce či celní řízení.",
        "Klient poskytne úplné, čitelné a platné podklady přímo Agentuře a správné doručovací údaje. Pokud podklady chybí, nelze překlad zahájit. Neposkytnutí podkladů samo o sobě neznamená automatické splnění celé služby ani automatický zánik práva na vrácení peněz.",
      ],
    },
    {
      heading: "6. Chyby, nedoručení a reklamace",
      paragraphs: [
        "Problém oznamte na kontakt@cinasolo.cz s číslem objednávky a popisem bez kopií dokladů. Koordinátor přijme reklamaci své služby a pomůže řešit chybu překladu s Agenturou nebo nedoručení s Agenturou a dopravcem. Podle povahy vady přichází v úvahu oprava, nové dodání, přiměřená sleva či vrácení odpovídající částky v souladu se zákonem. Reklamace bude vyřízena v zákonné lhůtě.",
        "Koordinátor nezaručuje kladné rozhodnutí čínského úřadu. Zamítnutí žádosti však samo o sobě nevylučuje reklamaci vadné služby či vadného překladu ani jiná zákonná práva Klienta. Rozlišuje se rozhodnutí úřadu nezávislé na kvalitě dodané služby a skutečná vada plnění.",
      ],
    },
    {
      heading: "7. Zrušení objednávky a odstoupení",
      paragraphs: [
        "Chcete-li objednávku zrušit, napište co nejdříve na kontakt@cinasolo.cz. Spotřebitel má u smlouvy uzavřené na dálku právo odstoupit do 14 dnů od uzavření, pokud se na konkrétní plnění neuplatní zákonná výjimka. Odstoupení můžete poslat e-mailem nebo poštou; stačí uvést své jméno, kontakt, číslo a datum objednávky a jednoznačné oznámení, že odstupujete.",
        "Zahájení služby či dodání digitálního průvodce před koncem této lhůty a případná ztráta práva na odstoupení se řídí zákonem a vyžadovaným výslovným souhlasem a poučením. Samotné přijetí těchto podmínek nepovažujeme za automatické vzdání se práva. Zpřístupnění průvodce samo o sobě neznamená automatickou ztrátu práv ke všem ostatním částem balíčku.",
        "Při platném odstoupení vrátíme příslušné prostředky zákonným způsobem a v zákonné lhůtě. Případná úhrada již poskytnuté části služby závisí na splnění zákonných podmínek, nikoli pouze na tom, že byla provedena rezervace u Agentury.",
      ],
    },
    {
      heading: "8. Závěrečná ustanovení",
      paragraphs: [
        "Smlouva se řídí českým právem; kogentní práva spotřebitele zůstávají zachována. Pro objednávku platí znění podmínek přijaté při jejím uzavření. Spotřebitel se může při sporu obrátit na {disputes}.",
      ],
    },
  ],
  privacyLink: "informací o soukromí",
  disputesLink: "Českou obchodní inspekci pro mimosoudní řešení spotřebitelských sporů",
  template: {
    label: "Vzor oznámení:",
    text: "Adresát: Jan Ptáček, kontakt@cinasolo.cz, Nad Okrouhlíkem 2372/14, 182 00 Praha. Oznamuji, že odstupuji od smlouvy o službě Čína Solo. Číslo a datum objednávky: … Jméno a adresa spotřebitele: … Datum oznámení: … Podpis, pokud je oznámení zasíláno v listinné podobě: …",
    after: 6,
  },
  updated: "Aktualizováno 14. listopadu 2026.",
};

const en: TermsContent = {
  title: "Terms and conditions | Čína Solo",
  heading: "Terms and conditions",
  translationNote: "This is an English translation of our Czech terms: {original}.",
  sections: [
    {
      heading: "1. Who runs Čína Solo and what it does",
      paragraphs: [
        "Čína Solo is run by Jan Ptáček, business ID (IČO) 24398489, Nad Okrouhlíkem 2372/14, 182 00 Prague, Czech Republic, email kontakt@cinasolo.cz (the “Coordinator”). The person ordering the package is referred to as the “Client”.",
        "The Coordinator provides practical know-how and coordinates the order of a translation from an agency in China. The Coordinator is not a translator, a Chinese authority or an issuer of driving permits, does not submit the application for the Client and does not represent the Client in proceedings before the authorities. The translation is made by a Chinese translation agency (the “Agency”).",
      ],
    },
    {
      heading: "2. What the order includes",
      list: [
        "A practical guide and instructions for preparing to drive in China.",
        "Communication with the Agency about the order, and passing its direct contact to the Client.",
        "Payment of the translation costs to the Agency from the payment received from the Client.",
        "Coordination of the translation and its delivery according to the chosen option.",
      ],
      paragraphs: [
        "The price is not a fee for a driving permit. The translation alone does not entitle anyone to drive. Before ordering, the Client checks the current requirements for the translation and other documents with the office where they will apply. That office alone decides whether to accept the documents and issue the permit.",
      ],
    },
    {
      heading: "3. Order, payment and price",
      paragraphs: [
        "The Client orders the package through the payment link on the website. The contract for the information and coordination service is concluded with the Coordinator, who receives the payment through Stripe and pays the Agency for the translation and the relevant delivery from the amount received. This does not make the Coordinator the maker of the translation.",
        "The package price is 1,399 CZK, including know-how, coordination and the cost of the translation. Delivery within China costs 0 CZK, standard delivery to the Czech Republic 1,190 CZK and express delivery to the Czech Republic 1,780 CZK. The total price is therefore 1,399 CZK, 2,589 CZK or 3,179 CZK depending on the chosen delivery, and is shown before payment. The Coordinator is not a VAT payer. The Client pays any official fees directly to the authority.",
      ],
    },
    {
      heading: "4. You send your documents directly to the Agency",
      paragraphs: [
        "After the payment is confirmed, the Client receives instructions and the Agency's contact. The Client may also ask for details about the translator before ordering. The Client sends scans of the passport and driving licence directly to the Agency, not to the Coordinator. Before sending them, the Client checks the identity of the recipient, the documents required and the recipient's rules for handling data.",
        "The Coordinator does not require or keep the scans. For communication, payment and delivery, the Coordinator processes contact, delivery and order details as described in the {privacy}. Please do not attach scans to questions or complaints addressed to the Coordinator either.",
      ],
    },
    {
      heading: "5. Translation and delivery times",
      paragraphs: [
        "The translation usually takes 1–3 working days from the moment the Agency receives complete documents. The estimated total times including translation are up to 6 days within China, up to 18 days for standard delivery to the Czech Republic and up to 10 days for express delivery to the Czech Republic. These times are not guaranteed; the carrier or customs may extend them.",
        "The Client provides complete, legible and valid documents directly to the Agency, and correct delivery details. If documents are missing, the translation cannot start. Failure to provide the documents does not in itself mean that the whole service has been fulfilled or that the right to a refund has ended.",
      ],
    },
    {
      heading: "6. Mistakes, non-delivery and complaints",
      paragraphs: [
        "Report a problem to kontakt@cinasolo.cz with your order number and a description, without copies of documents. The Coordinator accepts complaints about its own service and helps to resolve a mistake in the translation with the Agency, or non-delivery with the Agency and the carrier. Depending on the nature of the defect, the remedy may be a correction, a new delivery, a reasonable discount or a refund of the corresponding amount, in accordance with the law. Complaints are settled within the statutory period.",
        "The Coordinator does not guarantee a positive decision by the Chinese authority. However, a rejected application does not in itself rule out a complaint about a defective service or translation, or any other statutory rights of the Client. A decision of the authority that is unrelated to the quality of the service is distinguished from an actual defect in what was delivered.",
      ],
    },
    {
      heading: "7. Cancelling an order and withdrawing from the contract",
      paragraphs: [
        "If you want to cancel your order, write to kontakt@cinasolo.cz as soon as possible. A consumer who concludes a contract at a distance has the right to withdraw within 14 days of its conclusion, unless a statutory exception applies to the particular service. You can send your withdrawal by email or by post. It is enough to give your name, contact details, order number and date, and a clear statement that you are withdrawing.",
        "Starting the service or supplying the digital guide before the end of this period, and any resulting loss of the right to withdraw, are governed by law and by the express consent and information it requires. We do not treat acceptance of these terms alone as an automatic waiver of this right. Making the guide available does not in itself mean an automatic loss of rights to all other parts of the package.",
        "If the withdrawal is valid, we will return the relevant amount in the manner and within the period set by law. Whether any payment is due for a part of the service already provided depends on the statutory conditions, not merely on a booking having been made with the Agency.",
      ],
    },
    {
      heading: "8. Final provisions",
      paragraphs: [
        "The contract is governed by Czech law; mandatory consumer rights remain unaffected. The version of the terms accepted when the order was concluded applies to that order. In a dispute, a consumer may turn to the {disputes}.",
      ],
    },
  ],
  privacyLink: "privacy information",
  disputesLink: "Czech Trade Inspection Authority for out-of-court resolution of consumer disputes",
  template: {
    label: "Sample notice:",
    text: "To: Jan Ptáček, kontakt@cinasolo.cz, Nad Okrouhlíkem 2372/14, 182 00 Prague. I hereby give notice that I withdraw from the contract for the Čína Solo service. Order number and date: … Name and address of the consumer: … Date of notice: … Signature, if the notice is sent on paper: …",
    after: 6,
  },
  updated: "Updated 14 November 2026.",
};

export const terms: Record<Language, TermsContent> = { cs, en };
