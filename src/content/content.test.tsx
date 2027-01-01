import type { PropsWithChildren, ReactElement } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import PricingSection from "@/components/PricingSection";
import { CookieConsentProvider } from "@/hooks/useCookieConsent";
import { languageOf, pageOf, routes } from "@/lib/i18n";
import { checkoutUrl, DELIVERY_CHECKOUTS, type DeliveryOption } from "@/lib/stripe";
import { trackPage } from "@/lib/tracking";
import Success from "@/pages/Success";
import { common } from "./common";
import { guide } from "./guide";
import { home } from "./home";
import { pages } from "./pages";
import { privacy } from "./privacy";
import { terms } from "./terms";

vi.mock("framer-motion", () => ({
  motion: { div: ({ children }: PropsWithChildren) => <div>{children}</div>, nav: ({ children }: PropsWithChildren) => <nav>{children}</nav> },
  AnimatePresence: ({ children }: PropsWithChildren) => <>{children}</>,
}));
afterEach(cleanup);

const show = (element: ReactElement, path: string) => render(
  <HelmetProvider><CookieConsentProvider><MemoryRouter initialEntries={[path]}>{element}</MemoryRouter></CookieConsentProvider></HelmetProvider>);

/** Replaces every text by its type, so only the structure is left. */
const shape = (value: unknown): unknown =>
  Array.isArray(value) ? value.map(shape)
    : value && typeof value === "object" ? Object.fromEntries(Object.entries(value).map(([key, v]) => [key, shape(v)]))
      : typeof value;
const texts = (value: unknown): string[] =>
  typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(texts) : [];
/** Prices, day counts and dates, without spaces and separators. */
const amounts = (value: unknown) =>
  (texts(value).join(" ").match(/\d[\d\s,]*(?= ?(?:Kč|CZK))/g) ?? []).map(n => n.replace(/\D/g, ""));
const links = (value: unknown) => (texts(value).join(" ").match(/\{\w+\}/g) ?? []).filter(link => link !== "{original}");

describe("Czech and English content", () => {
  it.each(Object.entries({ common, guide, home, pages, privacy, terms }))("%s has the same structure, prices and links", (_, content) => {
    expect(shape(content.en)).toEqual(shape(content.cs));
    expect(amounts(content.en)).toEqual(amounts(content.cs));
    expect(links(content.en)).toEqual(links(content.cs));
  });
});

describe("English pages", () => {
  it("recognises language and page from the address", () => {
    expect(languageOf("/en")).toBe("en");
    expect(languageOf("/english")).toBe("cs");
    expect(pageOf("/en/")).toBe("home");
    expect(pageOf("/en/terms")).toBe("terms");
    expect(pageOf("/en/nothing")).toBeUndefined();
  });
  it("shows the same prices and leads to the English checkout", () => {
    show(<PricingSection />, routes.home.en);
    expect(screen.getByRole("status")).toHaveTextContent("2,589 CZK");
    expect(screen.getByRole("link", { name: "Continue to payment" }))
      .toHaveAttribute("href", checkoutUrl("CZ_STANDARD", "en"));
  });
  it("never sends an English customer to a Czech checkout", () => {
    const options = Object.keys(DELIVERY_CHECKOUTS) as DeliveryOption[];
    const english = options.map(option => checkoutUrl(option, "en"));
    expect(new Set(english).size).toBe(options.length);
    options.forEach((option, index) => {
      expect(english[index]).toMatch(/^https:\/\/buy\.stripe\.com\/\w+\?locale=en$/);
      expect(english[index]).not.toContain(DELIVERY_CHECKOUTS[option].url);
      expect(checkoutUrl(option, "cs")).toBe(DELIVERY_CHECKOUTS[option].url);
    });
  });
  it.each([
    [routes.success.en, pages.en.success.heading],
    [routes.success.cs, pages.cs.success.heading],
  ])("shows the page after payment at %s in the right language", (address, heading) => {
    show(<Routes>
      <Route path={routes.success.cs} element={<Success />} />
      <Route path={routes.success.en} element={<Success />} />
    </Routes>, address);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
  });
  it("does not track the page after payment in either language", () => {
    window.gtag = vi.fn();
    trackPage(routes.success.en, { analytics: true, marketing: false });
    trackPage(routes.success.cs, { analytics: true, marketing: false });
    expect(window.gtag).not.toHaveBeenCalled();
    delete window.gtag;
  });
});
