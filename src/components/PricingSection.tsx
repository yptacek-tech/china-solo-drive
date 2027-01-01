import { motion } from "framer-motion";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DELIVERY_CHECKOUTS, type DeliveryOption } from "@/lib/stripe";
import { SERVICE_PRICE_CZK } from "@/lib/service";
import { Link } from "react-router-dom";

const features = [
  "Praktický průvodce a instrukce pro přípravu na cestu",
  "Náklady na překlad průkazu a podkladů ke kategoriím oprávnění u čínské agentury",
  "Komunikace s agenturou a úhrada její práce z vaší platby",
  "Koordinace doručení do ČR nebo na adresu v Číně",
];

const deliveryOptions = Object.keys(DELIVERY_CHECKOUTS) as DeliveryOption[];
const formatPrice = (amount: number) => `${amount.toLocaleString("cs-CZ")} Kč`;

const PricingSection = () => {
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>("CZ_STANDARD");
  const checkout = DELIVERY_CHECKOUTS[deliveryOption];
  return (
    <section id="balicek" className="py-20 md:py-28 bg-secondary/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
            Co si objednáváte?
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
                Průvodce a koordinace překladu
              </h3>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-foreground">
                  {SERVICE_PRICE_CZK.toLocaleString("cs-CZ")}
                </span>
                <span className="text-lg sm:text-xl font-semibold text-muted-foreground">
                  Kč
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                Cena balíčku bez dopravy. Zahrnuje průvodce, koordinaci a překlad agenturou.
              </p>

              {/* Divider */}
              <div className="my-6 sm:my-8 h-px bg-border" />

              {/* Features */}
              <ul className="space-y-3 sm:space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full bg-success/20 shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-success" />
                    </div>
                    <span className="text-sm sm:text-base text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
                Platbu za balíček přijímá Čína Solo a z ní hradí překlad agentuře.
                Skeny dokladů posíláte přímo agentuře. Podání žádosti, vydání
                řidičského oprávnění ani správní poplatky nejsou součástí ceny.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Před objednávkou si přečtěte{" "}
                <Link to="/obchodni-podminky" className="underline">obchodní podmínky</Link>{" "}
                a{" "}
                <Link to="/ochrana-osobnich-udaju" className="underline">informace o osobních údajích</Link>.
              </p>

              <fieldset className="mt-8">
                <legend className="mb-1 font-semibold text-foreground">Vyberte doručení</legend>
                <p className="mb-3 text-sm text-muted-foreground">Ceny vpravo zahrnují balíček i dopravu.</p>
                <div className="grid gap-2">
                  {deliveryOptions.map(option => {
                    const { label, shippingCzk } = DELIVERY_CHECKOUTS[option];
                    return (
                      <label key={option} className="grid cursor-pointer grid-cols-[auto_1fr_auto] items-start gap-3 rounded-xl border border-border px-3 py-3 hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-muted/70 sm:px-4">
                        <input type="radio" name="delivery-option" value={option} checked={deliveryOption === option}
                          onChange={() => setDeliveryOption(option)} className="mt-0.5 size-4 accent-primary" />
                        <span className="text-sm">
                          <strong className="font-semibold">{label}</strong>
                          <span className="mt-0.5 block text-muted-foreground">
                            {shippingCzk ? `Doprava ${formatPrice(shippingCzk)}` : "Doprava zdarma"}
                          </span>
                        </span>
                        <span className="whitespace-nowrap text-sm font-semibold tabular-nums">{formatPrice(SERVICE_PRICE_CZK + shippingCzk)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <p className="mt-5 flex items-baseline justify-between gap-3 text-sm text-foreground" role="status">
                <span>Celkem včetně dopravy</span>
                <strong className="whitespace-nowrap text-xl tabular-nums">{formatPrice(SERVICE_PRICE_CZK + checkout.shippingCzk)}</strong>
              </p>

              {/* CTA */}
              <Button
                variant="action"
                size="xl"
                className="mt-4 w-full"
                asChild
              >
                <a href={checkout.url}>Pokračovat k platbě</a>
              </Button>

              {/* Trust */}
              <p className="mt-4 text-center text-sm text-muted-foreground">
                Bezpečná platba kartou
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
