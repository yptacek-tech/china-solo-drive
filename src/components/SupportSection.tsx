import { Link } from "react-router-dom";
import { home } from "@/content/home";
import { useLanguage } from "@/lib/i18n";

const SupportSection = () => {
  const { language, path } = useLanguage();
  const t = home[language].support;
  return (
  <section className="py-14 md:py-20 bg-background" aria-labelledby="support-title">
    <div className="container max-w-4xl">
      <h2 id="support-title" className="text-2xl md:text-3xl font-bold text-center">{t.heading}</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {t.roles.map(item => (
          <div key={item.title} className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-semibold mb-3">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-border p-5 text-sm text-muted-foreground leading-relaxed">
        <h3 className="font-semibold text-foreground mb-2">{t.questionHeading}</h3>
        <p>{t.writeTo} <a className="underline" href="mailto:kontakt@cinasolo.cz">kontakt@cinasolo.cz</a>.{" "}
          {t.questionText}{" "}
          <Link className="underline" to={path("terms")}>{t.remedies}</Link>.
        </p>
      </div>
    </div>
  </section>
  );
};
export default SupportSection;
