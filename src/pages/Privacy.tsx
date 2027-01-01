import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useCookieConsent } from "@/hooks/useCookieConsent";
import { Button } from "@/components/ui/button";
import { privacy } from "@/content/privacy";
import { fill } from "@/lib/fill";
import { useLanguage } from "@/lib/i18n";

const Privacy = () => {
  const { openSettings } = useCookieConsent();
  const { language } = useLanguage();
  const t = privacy[language];
  const links = {
    email: <a href="mailto:kontakt@cinasolo.cz" className="underline">kontakt@cinasolo.cz</a>,
    google: <a className="underline" href="https://policies.google.com/privacy">Google</a>,
    meta: <a className="underline" href="https://www.facebook.com/privacy/policy/">Meta</a>,
    stripe: <a className="underline" href="https://stripe.com/privacy">Stripe</a>,
    authority: <a className="underline" href="https://uoou.gov.cz/">{t.authority}</a>,
  };
  const section = ({ heading, paragraphs = [] }: { heading: string; paragraphs?: string[] }, children?: ReactNode, className?: string) => (
    <section className={className}>
      <h2 className="text-xl font-semibold text-foreground mb-3">{heading}</h2>
      {paragraphs.map((text, i) => <p key={i} className={i ? "mt-3" : undefined}>{fill(text, links)}</p>)}
      {children}
    </section>
  );
  return (
    <div className="min-h-screen bg-background">
      <SEO title={t.title} page="privacy" />
      <Navbar />
      <main className="container max-w-3xl pt-28 pb-20">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">{t.heading}</h1>
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          {section(t.documents, null, "rounded-xl border border-border bg-card p-6")}
          {section(t.controller)}
          {section(t.purposes,
            <ul className="list-disc ml-5 space-y-3">
              {t.purposes.items.map(item => (
                <li key={item.label}><strong className="text-foreground">{item.label}</strong> {item.text}</li>
              ))}
            </ul>)}
          {section(t.recipients)}
          {section(t.cookies, <>
            <p>{t.cookies.text}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">{t.cookies.tableCaption}</caption>
                <thead><tr className="border-b border-border">
                  {t.cookies.columns.map(column => <th key={column} className="p-2" scope="col">{column}</th>)}
                </tr></thead>
                <tbody>
                  {t.cookies.rows.map((row, i) => (
                    <tr key={row[0]} className={i < t.cookies.rows.length - 1 ? "border-b border-border" : undefined}>
                      {row.map(cell => <td key={cell} className="p-2">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm">{t.cookies.note}</p>
            <Button variant="outline" className="mt-4" onClick={openSettings}>{t.cookies.button}</Button>
          </>)}
          {section(t.retention)}
          {section(t.rights)}
          <p className="text-sm border-t border-border pt-4">{t.updated}</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default Privacy;
