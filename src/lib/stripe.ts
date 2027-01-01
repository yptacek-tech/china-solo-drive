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

export type DeliveryOption = keyof typeof DELIVERY_CHECKOUTS;

/**
 * English copies of the same three options: same prices, English texts, English
 * terms, and a return to /en/success. Change a price in both sets in Stripe.
 */
const ENGLISH_CHECKOUT_URLS: Record<DeliveryOption, string> = {
  CZ_STANDARD: "https://buy.stripe.com/8x26oI9ea1hPeNdd1F5gc0a",
  CZ_EXPRESS: "https://buy.stripe.com/eVq8wQbmi3pXbB15zd5gc0b",
  CN: "https://buy.stripe.com/bJe7sM8a63pX8oPf9N5gc0c",
};

export const checkoutUrl = (option: DeliveryOption, language: Language) =>
  language === "en" ? `${ENGLISH_CHECKOUT_URLS[option]}?locale=en` : DELIVERY_CHECKOUTS[option].url;

// Existing Czech checkout with both shipping methods.
export const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/7sY00k2PMf8F34v3r55gc03";
