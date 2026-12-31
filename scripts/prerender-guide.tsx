import { readFileSync, writeFileSync } from "node:fs";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server.js";
import { CookieConsentProvider } from "../src/hooks/useCookieConsent";
import { languageOf, routes } from "../src/lib/i18n";
import HowToDrive from "../src/pages/HowToDrive";
import Index from "../src/pages/Index";

const pageMetadata = /<!-- page-metadata:start -->[\s\S]*?<!-- page-metadata:end -->/;
const root = '<div id="root"></div>';
const htmlTag = '<html lang="cs">';
const template = readFileSync("dist/index.html", "utf8");
if (!pageMetadata.test(template) || !template.includes(root) || !template.includes(htmlTag)) {
  throw new Error("Could not find the HTML metadata, language and root in dist/index.html");
}

/** Writes a page's own HTML file. The files are served by the rules in public/_redirects. */
function prerender(path: string, page: ReactElement, file: string, includeContent: boolean) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const content = renderToStaticMarkup(
    <HelmetProvider context={helmetContext}>
      <CookieConsentProvider>
        <StaticRouter location={path}>{page}</StaticRouter>
      </CookieConsentProvider>
    </HelmetProvider>,
  );
  const { helmet } = helmetContext;
  if (!helmet) throw new Error(`No metadata for ${path}`);
  let html = template
    .replace(pageMetadata, () => [helmet.title, helmet.meta, helmet.link].join("\n    "))
    .replace(htmlTag, `<html lang="${languageOf(path)}">`);
  if (languageOf(path) === "en") html = html.replace(/ *<meta name="keywords".*\n/, "");
  if (includeContent) html = html.replace(root, () => `<div id="root">${content}</div>`);
  writeFileSync(`dist/${file}`, html);
}

prerender(routes.guide.cs, <HowToDrive />, "jak-ridit-v-cine.html", true);
prerender(routes.guide.en, <HowToDrive />, "en-driving-in-china.html", true);
// Like the Czech home page: metadata only, the content is animated in by the app.
prerender(routes.home.en, <Index />, "en.html", false);
