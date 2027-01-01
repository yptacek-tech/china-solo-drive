import { readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server.js";
import { CookieConsentProvider } from "../src/hooks/useCookieConsent";
import { drivingGuidePath } from "../src/lib/drivingGuide";
import HowToDrive from "../src/pages/HowToDrive";

const helmetContext: { helmet?: HelmetServerState } = {};
const guide = renderToStaticMarkup(
  <HelmetProvider context={helmetContext}>
    <CookieConsentProvider>
      <StaticRouter location={drivingGuidePath}>
        <HowToDrive />
      </StaticRouter>
    </CookieConsentProvider>
  </HelmetProvider>,
);

const { helmet } = helmetContext;
const pageMetadata = /<!-- page-metadata:start -->[\s\S]*?<!-- page-metadata:end -->/;
const root = '<div id="root"></div>';
const template = readFileSync("dist/index.html", "utf8");
if (!helmet || !pageMetadata.test(template) || !template.includes(root)) {
  throw new Error("Could not find the HTML metadata and root for the driving guide");
}

const html = template
  .replace(pageMetadata, () => [helmet.title, helmet.meta, helmet.link].join("\n    "))
  .replace(root, () => `<div id="root">${guide}</div>`);

writeFileSync(`dist${drivingGuidePath}.html`, html);
