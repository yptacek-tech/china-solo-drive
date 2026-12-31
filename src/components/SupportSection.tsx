import { Link } from "react-router-dom";
import { home } from "@/content/home";
import { fill } from "@/lib/fill";
import { useLanguage } from "@/lib/i18n";

const SupportSection = () => {
  const { language, path } = useLanguage();
  const t = home[language].support;
  const links = {
    email: <a className="underline text-foreground" href="mailto:kontakt@cinasolo.cz">kontakt@cinasolo.cz</a>,
    terms: <Link className="underline text-foreground" to={path("terms")}>{t.termsLink}</Link>,
  };
  return (
    <section className="py-14 md:py-20 bg-background" aria-labelledby="support-title">
      <div className="container max-w-2xl">
        <h2 id="support-title" className="text-2xl md:text-3xl font-bold text-center">{t.heading}</h2>
        <div className="mt-8 rounded-xl border border-border bg-card p-6 md:p-8">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {t.paragraphs.map((text, index) => <p key={index}>{fill(text, links)}</p>)}
          </div>
          <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">{t.details}</p>
        </div>
      </div>
    </section>
  );
};
export default SupportSection;
