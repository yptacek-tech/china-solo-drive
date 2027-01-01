import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WarningSection from "@/components/WarningSection";
import HowItWorks from "@/components/HowItWorks";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import SupportSection from "@/components/SupportSection";
import { common } from "@/content/common";
import { home } from "@/content/home";
import { routes, SITE_URL, useLanguage, type Language } from "@/lib/i18n";
import { SERVICE_PRICE_CZK } from "@/lib/service";

const schemas = (language: Language) => {
  const { service, faq } = home[language];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.description,
      serviceType: service.type,
      provider: {
        "@type": "Person",
        name: "Jan Ptáček",
        identifier: "24398489",
        url: SITE_URL,
      },
      offers: {
        "@type": "Offer",
        price: String(SERVICE_PRICE_CZK),
        priceCurrency: "CZK",
        description: service.offer,
        url: `${SITE_URL}${routes.home[language]}#${common[language].anchors.package}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.items.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
};

const Index = () => {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen">
      <SEO
        title={home[language].title}
        description={home[language].service.description}
        page="home"
        schema={schemas(language)}
      />
      <Navbar />
      <Hero />
      <WarningSection />
      <HowItWorks />
      <PricingSection />
      <SupportSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
