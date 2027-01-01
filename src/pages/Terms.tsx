import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { terms } from "@/content/terms";
import { fill } from "@/lib/fill";
import { routes, useLanguage } from "@/lib/i18n";

const Terms = () => {
  const { language, path } = useLanguage();
  const t = terms[language];
  const links = {
    privacy: <Link className="underline" to={path("privacy")}>{t.privacyLink}</Link>,
    disputes: <a className="underline" href="https://coi.gov.cz/informace-o-adr/">{t.disputesLink}</a>,
    original: <Link className="underline" to={routes.terms.cs} hrefLang="cs" lang="cs">{terms.cs.heading}</Link>,
  };
  return (
    <div className="min-h-screen bg-background">
      <SEO title={t.title} page="terms" />
      <Navbar />
      <main className="container max-w-3xl pt-28 pb-20">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">{t.heading}</h1>
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          {t.translationNote && <p>{fill(t.translationNote, links)}</p>}
          {t.sections.map((section, index) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-foreground mb-3">{section.heading}</h2>
              {section.list && (
                <ul className="list-disc ml-5 space-y-2">
                  {section.list.map(item => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.paragraphs.map((text, i) => (
                <p key={i} className={i || section.list ? "mt-3" : undefined}>{fill(text, links)}</p>
              ))}
              {index === t.template.after && (
                <div className="mt-4 rounded-lg border border-border p-4 text-sm">
                  <strong className="text-foreground">{t.template.label}</strong>
                  <p className="mt-2">{t.template.text}</p>
                </div>
              )}
              {index === t.sections.length - 1 && <p className="mt-3 text-sm">{t.updated}</p>}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default Terms;
