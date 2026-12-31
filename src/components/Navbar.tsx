import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { common } from "@/content/common";
import { useLanguage } from "@/lib/i18n";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, page, other, otherPath, path } = useLanguage();
  const { nav, anchors, switchTo } = common[language];
  const isHomePage = page === "home";
  const section = (id: string) => (isHomePage ? "" : path("home")) + `#${id}`;
  const rafId = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      if (rafId.current) return;
      rafId.current = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        rafId.current = 0;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const navLinks = [
    { href: path("guide"), label: nav.guide, isRoute: true },
    { href: section(anchors.howItWorks), label: nav.howItWorks, isRoute: false },
    { href: section(anchors.package), label: nav.package, isRoute: false },
    { href: section(anchors.faq), label: nav.faq, isRoute: false },
    { href: path("blog"), label: nav.blog, isRoute: true },
  ];

  const languageLink = (
    <Link
      to={otherPath}
      hrefLang={other}
      aria-label={switchTo.label}
      onClick={() => setIsMobileMenuOpen(false)}
      className="p-2 md:-ml-3 md:-mr-2 text-sm font-medium text-muted-foreground transition-colors hover:text-action"
    >
      {switchTo.short}
    </Link>
  );

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "tween", duration: 0.3 }}
      style={{ willChange: "transform" }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 bg-card/95 backdrop-blur-md shadow-lg border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to={path("home")} className="flex items-center gap-2">
            <img src="/icon.svg" alt="Čína Solo" className="h-8 w-8" />
            <span className="text-lg sm:text-xl md:text-2xl font-bold transition-colors text-foreground">
              Čína Solo
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-medium transition-colors hover:text-action text-foreground"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium transition-colors hover:text-action text-foreground"
                >
                  {link.label}
                </a>
              )
            ))}
            <Button variant="nav" size="default" asChild>
              <a href={section(anchors.package)}>{nav.cta}</a>
            </Button>
            {languageLink}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-1 md:hidden">
          {languageLink}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={isMobileMenuOpen}
            className="p-2 rounded-lg transition-colors text-foreground"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                link.isRoute ? (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-foreground font-medium py-2 hover:text-action transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-foreground font-medium py-2 hover:text-action transition-colors"
                  >
                    {link.label}
                  </a>
                )
              ))}
              <Button variant="action" size="lg" className="w-full" asChild>
                <a href={section(anchors.package)} onClick={() => setIsMobileMenuOpen(false)}>
                  {nav.cta}
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
