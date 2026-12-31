import { motion } from "framer-motion";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { checkoutUrl, DELIVERY_CHECKOUTS, type DeliveryOption } from "@/lib/stripe";
import { currencyLabel, formatNumber, formatPrice, SERVICE_PRICE_CZK } from "@/lib/service";
import { common } from "@/content/common";
import { home } from "@/content/home";
import { useLanguage } from "@/lib/i18n";
import { Link } from "react-router-dom";

const deliveryOptions = Object.keys(DELIVERY_CHECKOUTS) as DeliveryOption[];

const PricingSection = () => {
  const { language, path } = useLanguage();
  const t = home[language].pricing;
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>("CZ_STANDARD");
  const checkout = DELIVERY_CHECKOUTS[deliveryOption];
  return (
    <section id={common[language].anchors.package} className="py-20 md:py-28 bg-secondary/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
            {t.heading}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative bg-card rounded-2xl border-2 border-action shadow-xl overflow-hidden">

            <div className="p-5 sm:p-6 md:p-8">
              {/* Header */}
              <h3 className="text-base sm:text-lg font-semibold text-foreground">
                {t.name}
              </h3>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-foreground">
                  {formatNumber(SERVICE_PRICE_CZK, language)}
                </span>
                <span className="text-lg sm:text-xl font-semibold text-muted-foreground">
                  {currencyLabel[language]}
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                {t.priceNote}
              </p>

              {/* Divider */}
              <div className="my-6 sm:my-8 h-px bg-border" />

              {/* Features */}
              <ul className="space-y-3 sm:space-y-4">
                {t.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full bg-success/20 shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-success" />
                    </div>
                    <span className="text-sm sm:text-base text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
                {t.payment}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                {t.readFirst}{" "}
                <Link to={path("terms")} className="underline">{t.termsLink}</Link>{" "}
                {t.and}{" "}
                <Link to={path("privacy")} className="underline">{t.privacyLink}</Link>.
              </p>
              {t.beforeOrder && <p className="mt-4 text-sm text-muted-foreground">{t.beforeOrder}</p>}

              <fieldset className="mt-8">
                <legend className="mb-1 font-semibold text-foreground">{t.deliveryLegend}</legend>
                <p className="mb-3 text-sm text-muted-foreground">{t.deliveryNote}</p>
                <div className="grid gap-2">
                  {deliveryOptions.map(option => {
                    const { shippingCzk } = DELIVERY_CHECKOUTS[option];
                    return (
                      <label key={option} className="grid cursor-pointer grid-cols-[auto_1fr_auto] items-start gap-3 rounded-xl border border-border px-3 py-3 hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-muted/70 sm:px-4">
                        <input type="radio" name="delivery-option" value={option} checked={deliveryOption === option}
                          onChange={() => setDeliveryOption(option)} className="mt-0.5 size-4 accent-primary" />
                        <span className="text-sm">
                          <strong className="font-semibold">{t.delivery[option]}</strong>
                          <span className="mt-0.5 block text-muted-foreground">
                            {shippingCzk ? `${t.shipping} ${formatPrice(shippingCzk, language)}` : t.freeShipping}, {t.deliveryTime[option]}
                          </span>
                        </span>
                        <span className="whitespace-nowrap text-sm font-semibold tabular-nums">{formatPrice(SERVICE_PRICE_CZK + shippingCzk, language)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <p className="mt-5 flex items-baseline justify-between gap-3 text-sm text-foreground" role="status">
                <span>{t.total}</span>
                <strong className="whitespace-nowrap text-xl tabular-nums">{formatPrice(SERVICE_PRICE_CZK + checkout.shippingCzk, language)}</strong>
              </p>

              {/* CTA */}
              <Button
                variant="action"
                size="xl"
                className="mt-4 w-full"
                asChild
              >
                <a href={checkoutUrl(deliveryOption, language)}>{t.cta}</a>
              </Button>

              {/* Trust */}
              <p className="mt-4 text-center text-sm text-muted-foreground">
                {t.secure}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
