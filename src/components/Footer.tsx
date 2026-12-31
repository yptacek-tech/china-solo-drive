import { Link } from "react-router-dom";
import { useCookieConsent } from "@/hooks/useCookieConsent";
import { common } from "@/content/common";
import { useLanguage } from "@/lib/i18n";

const Footer = () => {
  const { openSettings } = useCookieConsent();
  const { language, path } = useLanguage();
  const t = common[language].footer;
  return (
    <footer className="py-6 sm:py-8 md:py-10 bg-primary text-primary-foreground">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-5 md:gap-6">
          <div className="text-center md:text-left">
            <p className="font-semibold text-base sm:text-lg">Čína Solo</p>
            <p className="text-xs sm:text-sm text-primary-foreground/70 mt-1">
              {t.owner}
            </p>
          </div>

          <p className="max-w-sm text-center md:text-left text-xs sm:text-sm text-primary-foreground/80">
            {t.summary}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 md:gap-6 text-xs sm:text-sm">
            <Link
              to={path("terms")}
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              {t.terms}
            </Link>
            <Link
              to={path("privacy")}
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              {t.privacy}
            </Link>
            <Link
              to={path("contact")}
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              {t.contact}
            </Link>
            <button type="button" onClick={openSettings} className="text-primary-foreground/80 hover:text-primary-foreground underline">
              {t.cookies}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
