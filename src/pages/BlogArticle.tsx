import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { articleDates, articles, type ArticlePage } from "@/content/articles";
import { common } from "@/content/common";
import { guide } from "@/content/guide";
import { fill } from "@/lib/fill";
import { dateLocale, SITE_URL, useLanguage } from "@/lib/i18n";

const permitSource = "https://govt.chinadaily.com.cn/s/202503/21/WS67dceb0b498eec7e1f7326ce/explore-hainan-how-to-get-a-temporary-driving-permit.html";

const BlogArticle = ({ page }: { page: ArticlePage }) => {
  const { language, path } = useLanguage();
  const { back, links, [page]: t } = articles[language];
  const { offer } = guide[language];
  const date = articleDates[page];
  const linkClass = "underline text-foreground";
  const parts = {
    hainan: <Link to={path("hainan")} className={linkClass}>{links.hainan}</Link>,
    guide: <Link to={path("guide")} className={linkClass}>{links.guide}</Link>,
    permit: <a href={permitSource} target="_blank" rel="noopener noreferrer" className={linkClass}>{links.permit}</a>,
  };
  return (
    <div className="min-h-screen bg-background">
      <SEO title={`${t.title} | Čína Solo`} description={t.excerpt} page={page} schema={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: t.title,
        description: t.excerpt,
        datePublished: date,
        inLanguage: language,
        url: SITE_URL + path(page),
        author: { "@type": "Organization", name: "Čína Solo" },
      }} />
      <Navbar />
      <main className="container max-w-3xl pt-28 pb-20">
        <Link to={path("blog")} className="text-sm text-muted-foreground underline">{back}</Link>
        <h1 className="mt-6 text-3xl md:text-5xl font-bold">{t.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          <time dateTime={date}>{new Date(date).toLocaleDateString(dateLocale[language])}</time>
        </p>
        <p className="mt-5 text-lg text-muted-foreground">{t.lead}</p>
        <div className="mt-8 space-y-8 text-muted-foreground leading-relaxed">
          {t.sections.map(section => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
              {section.facts && <p className="text-sm font-medium text-foreground">{section.facts}</p>}
              {section.intro && <p>{section.intro}</p>}
              {section.steps && (
                <ol className="list-decimal ml-5 space-y-3">
                  {section.steps.map(step => (
                    <li key={step.label}><strong className="text-foreground">{step.label}</strong> {step.text}</li>
                  ))}
                </ol>
              )}
              {section.paragraphs.map(text => <p key={text}>{fill(text, parts)}</p>)}
            </section>
          ))}
          <section className="rounded-xl bg-primary p-6 md:p-8 text-primary-foreground">
            <h2 className="text-2xl font-semibold mb-3">{offer.heading}</h2>
            <p className="text-primary-foreground/85">{offer.text}</p>
            <Button variant="hero" className="mt-6" asChild>
              <Link to={`${path("home")}#${common[language].anchors.package}`}>{offer.cta}</Link>
            </Button>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default BlogArticle;
