import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { common } from "@/content/common";
import { guide } from "@/content/guide";
import { useLanguage } from "@/lib/i18n";

const officialGuide = "https://english.beijing.gov.cn/mostrequested/drivinglicense/list/202012/t20201210_2161614.html";
const HowToDrive = () => {
  const { language, path } = useLanguage();
  const t = guide[language];
  return (
    <div className="min-h-screen bg-background">
      <SEO title={t.title} description={t.description} page="guide" />
      <Navbar />
      <main className="container max-w-3xl pt-28 pb-20">
        <Link to={path("home")} className="text-sm text-muted-foreground underline">{t.back}</Link>
        <h1 className="mt-6 text-3xl md:text-5xl font-bold">{t.heading}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{t.lead}</p>
        <div className="mt-8 space-y-8 text-muted-foreground leading-relaxed">
          <section className="rounded-xl bg-card border border-border p-6">
            <h2 className="text-xl font-semibold text-foreground mb-3">{t.start.heading}</h2>
            <p>{t.start.text}</p>
            <a href={officialGuide} className="mt-4 inline-block underline text-foreground">{t.start.link}</a>
            <p className="mt-2 text-sm">{t.start.checked} <time dateTime="2026-12-26">{t.start.checkedDate}</time>. {t.start.checkedNote}</p>
          </section>
          {t.sections.map(section => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-foreground mb-3">{section.heading}</h2>
              {section.list.length > 0 && (
                <ul className="list-disc ml-5 space-y-3">
                  {section.list.map(item => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.paragraphs.map((text, i) => (
                <p key={i} className={i || section.list.length ? "mt-3" : undefined}>{text}</p>
              ))}
            </section>
          ))}
          <section className="rounded-xl bg-primary p-6 md:p-8 text-primary-foreground">
            <h2 className="text-2xl font-semibold mb-3">{t.offer.heading}</h2>
            <p className="text-primary-foreground/85">{t.offer.text}</p>
            <Button variant="hero" className="mt-6" asChild>
              <Link to={`${path("home")}#${common[language].anchors.package}`}>{t.offer.cta}</Link>
            </Button>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default HowToDrive;
