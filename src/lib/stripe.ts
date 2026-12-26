export const DELIVERY_CHECKOUTS = {
  CZ_STANDARD: {
    label: "Standardní doručení do ČR",
    url: "https://buy.stripe.com/dRmbJ22PM3pXfRhaTx5gc06",
    shippingCzk: 1190,
  },
  CZ_EXPRESS: {
    label: "Expresní doručení do ČR",
    url: "https://buy.stripe.com/14A9AU7620dL7kLe5J5gc05",
    shippingCzk: 1780,
  },
  CN: {
    label: "Doručení po Číně",
    url: "https://buy.stripe.com/7sY3cw2PM9Ol0Wn5zd5gc04",
    shippingCzk: 0,
  },
} as const;

export type DeliveryOption = keyof typeof DELIVERY_CHECKOUTS;

// Existing Czech checkout with both shipping methods.
export const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/7sY00k2PMf8F34v3r55gc03";
