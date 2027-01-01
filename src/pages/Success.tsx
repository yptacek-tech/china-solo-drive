import { motion } from "framer-motion";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { CheckCircle, ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { pages } from "@/content/pages";
import { routes, useLanguage } from "@/lib/i18n";
import { RETURN_LANGUAGE_PARAM } from "@/lib/stripe";

const Success = () => {
  const { language, path } = useLanguage();
  const [params] = useSearchParams();
  const t = pages[language].success;
  // Both languages use the same Stripe links, which always return to the Czech page.
  if (language === "cs" && params.get(RETURN_LANGUAGE_PARAM) === "en") {
    return <Navigate to={routes.success.en} replace />;
  }
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO title={t.title} />
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center py-20">
        <div className="container max-w-lg mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mt-12"
          >
            {/* Success Icon */}
            <div className="mb-8">
              <div 
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-success/20"
                style={{
                  boxShadow: "0 0 30px hsla(var(--success), 0.3), 0 0 60px hsla(var(--success), 0.1)"
                }}
              >
                <CheckCircle className="w-12 h-12 text-success" />
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              {t.heading}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              {t.lead}
            </p>

            {/* Next Steps Card */}
            <div className="bg-card border border-border rounded-xl p-6 mb-8 text-left">
              <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-action" />
                {t.nextHeading}
              </h2>
              <ol className="space-y-3 text-muted-foreground">
                {t.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-action/20 text-action text-sm font-bold shrink-0">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mb-8 text-sm text-muted-foreground">
              {t.note}
            </p>

            {/* Back Button */}
            <Button variant="outline" asChild>
              <Link to={path("home")} className="inline-flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                {t.back}
              </Link>
            </Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Success;
