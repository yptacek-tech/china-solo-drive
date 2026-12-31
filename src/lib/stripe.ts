import type { Language } from "./i18n";

export const DELIVERY_CHECKOUTS = {
  CZ_STANDARD: {
    url: "https://buy.stripe.com/dRmbJ22PM3pXfRhaTx5gc06",
    shippingCzk: 1190,
  },
  CZ_EXPRESS: {
    url: "https://buy.stripe.com/14A9AU7620dL7kLe5J5gc05",
    shippingCzk: 1780,
  },
  CN: {
    url: "https://buy.stripe.com/7sY3cw2PM9Ol0Wn5zd5gc04",
    shippingCzk: 0,
  },
} as const;

/**
 * Stripe copies UTM parameters to the page it returns to after payment, so an
 * English customer can be sent on to the English version of that page.
 */
export const RETURN_LANGUAGE_PARAM = "utm_content";
export const checkoutUrl = (option: DeliveryOption, language: Language) =>
  DELIVERY_CHECKOUTS[option].url + (language === "en" ? `?${RETURN_LANGUAGE_PARAM}=en` : "");

export type DeliveryOption = keyof typeof DELIVERY_CHECKOUTS;

// Existing Czech checkout with both shipping methods.
export const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/7sY00k2PMf8F34v3r55gc03";
