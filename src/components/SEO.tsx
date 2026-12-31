import { Helmet } from "react-helmet-async";
import { routes, SITE_URL, useLanguage, type Page } from "@/lib/i18n";

interface SEOProps {
  title: string;
  description?: string;
  /** Sets the canonical address and links the two language versions. */
  page?: Page;
  schema?: object | object[];
}

const SEO = ({ title, description, page, schema }: SEOProps) => {
  const { language } = useLanguage();
  const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [];
  const canonical = page && SITE_URL + routes[page][language];

  return (
    <Helmet htmlAttributes={{ lang: language }}>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:locale" content={language === "cs" ? "cs_CZ" : "en_GB"} />
      <meta property="og:image" content={`${SITE_URL}/og-image-${language}.jpg`} />
      <meta name="twitter:image" content={`${SITE_URL}/og-image-${language}.jpg`} />
      {canonical && <meta property="og:url" content={canonical} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {page && <link rel="alternate" hrefLang="cs" href={SITE_URL + routes[page].cs} />}
      {page && <link rel="alternate" hrefLang="en" href={SITE_URL + routes[page].en} />}
      {schemas.map((s, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
