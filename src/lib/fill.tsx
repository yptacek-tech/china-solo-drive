import { Fragment, type ReactNode } from "react";

/** Puts links into a text: `fill("See {terms}.", { terms: <Link … /> })`. */
export function fill(text: string, parts: Record<string, ReactNode>): ReactNode {
  return text.split(/\{(\w+)\}/).map((piece, index) =>
    <Fragment key={index}>{index % 2 ? parts[piece] : piece}</Fragment>);
}
