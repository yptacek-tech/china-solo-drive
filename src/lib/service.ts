import type { Language } from "./i18n";

export const SERVICE_PRICE_CZK = 1399;

export const formatNumber = (amount: number, language: Language) =>
  amount.toLocaleString(language === "cs" ? "cs-CZ" : "en-GB");

export const currencyLabel: Record<Language, string> = { cs: "Kč", en: "CZK" };

export const formatPrice = (amount: number, language: Language) =>
  `${formatNumber(amount, language)} ${currencyLabel[language]}`;
