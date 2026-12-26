import type { PropsWithChildren } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PricingSection from "./PricingSection";
import { DELIVERY_CHECKOUTS } from "@/lib/stripe";

vi.mock("framer-motion", () => ({
  motion: { div: ({ children }: PropsWithChildren) => <div>{children}</div> },
}));
afterEach(cleanup);

describe("delivery-specific checkout", () => {
  it("defaults to standard delivery in Czechia with the matching total and checkout", () => {
    render(<MemoryRouter><PricingSection /></MemoryRouter>);
    expect(screen.getByRole("radio", { name: /Standardní doručení do ČR/ })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("2 589 Kč");
    expect(screen.getByRole("link", { name: "Pokračovat k platbě" }))
      .toHaveAttribute("href", DELIVERY_CHECKOUTS.CZ_STANDARD.url);
  });
  it.each([
    [/Expresní doručení do ČR/, "3 179 Kč", DELIVERY_CHECKOUTS.CZ_EXPRESS.url],
    [/Doručení po Číně/, "1 399 Kč", DELIVERY_CHECKOUTS.CN.url],
  ])("routes %s to the matching checkout and updates the total", (label, total, url) => {
    render(<MemoryRouter><PricingSection /></MemoryRouter>);
    const option = screen.getByRole("radio", { name: label });
    fireEvent.click(option);
    expect(option).toBeChecked();
    expect(screen.getByRole("radio", { name: /Standardní doručení do ČR/ })).not.toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent(total);
    expect(screen.getByRole("link", { name: "Pokračovat k platbě" })).toHaveAttribute("href", url);
  });
});
