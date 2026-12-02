import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(root, rel));

const failures = [];
const ok = (cond, msg) => {
  if (!cond) failures.push(msg);
};

ok(exists("index.html"), "index.html missing");
ok(exists("404.html"), "404.html missing");
ok(exists("privacy.html"), "privacy.html missing");
ok(exists("terms.html"), "terms.html missing");
ok(exists("robots.txt"), "robots.txt missing");
ok(exists("sitemap.xml"), "sitemap.xml missing");
ok(exists("llms.txt"), "llms.txt missing");
ok(exists("site.webmanifest"), "site.webmanifest missing");
ok(exists("assets/favicon.svg"), "favicon missing");
ok(exists("assets/apple-touch-icon.png"), "apple-touch-icon missing");
ok(exists("assets/fonts/plus-jakarta-sans-latin-400-normal.woff2"), "font 400 missing");
ok(exists("assets/fonts/plus-jakarta-sans-latin-600-normal.woff2"), "font 600 missing");
ok(exists("assets/fonts/plus-jakarta-sans-latin-700-normal.woff2"), "font 700 missing");
ok(exists("_headers"), "_headers missing");
ok(exists("render.yaml"), "render.yaml missing");
ok(exists("ASSETS.md"), "ASSETS.md missing");
ok(exists("README.md"), "README missing");
ok(exists("js/site-data.js"), "site-data.js missing");
ok(exists("js/site-bind.js"), "site-bind.js missing");

const index = read("index.html");
ok(index.includes("data-ms-field="), "data-ms-field hooks missing");
ok(index.includes('data-ms-list="services"'), "services list hook missing");
ok(index.includes('data-ms-list="hours"'), "hours list hook missing");
ok(index.includes('data-ms-list="gallery"'), "gallery list hook missing");
ok(index.includes('data-ms-list="reviews"'), "reviews list hook missing");
ok(index.includes('data-ms-list="faq"'), "faq list hook missing");
ok(index.includes('data-ms-list="footer-services"'), "footer-services list hook missing");
ok(index.includes('data-ms-field="footer.tagline"'), "footer tagline hook missing");
ok(index.includes('data-service="service-1"'), "service-1 placeholder missing");
ok(index.includes('data-service="service-3"'), "service-3 placeholder missing");
ok(index.includes("data-ms-hero-image"), "hero image hook missing");
ok(index.includes('id="visit-map-frame"'), "visit map frame missing");
ok(/id="visit-map-frame"[\s\S]*?src="about:blank"/.test(index), "map iframe should be about:blank");
ok(!/Pike\s+St/i.test(index), "Seattle Pike St map embed still present");
ok(index.includes("application/ld+json"), "JSON-LD missing");
ok(index.includes("LocalBusiness") || index.includes("HairSalon"), "LocalBusiness schema missing");
ok(index.includes('rel="canonical"'), "canonical missing");
ok(index.includes("og:type"), "og:type missing");
ok(index.includes("twitter:card"), "twitter card missing");
ok(index.includes("apple-touch-icon"), "apple-touch-icon link missing");
ok(index.includes("site.webmanifest"), "manifest link missing");
ok(index.includes("privacy.html"), "privacy footer link missing");
ok(index.includes("terms.html"), "terms footer link missing");
ok(index.includes("site-error"), "error banner missing");
ok(!index.includes("fonts.googleapis.com"), "Google Fonts stylesheet still linked");
ok(!index.includes("fonts.gstatic.com"), "Google Fonts preconnect still linked");
ok(!index.includes("Jackson B."), "fabricated review quotes still present");
ok(!/Puget Barbershop/i.test(index), "Puget brand still present");
ok(!/Haircut|Hot towel shave|barbershop|Barber cutting/i.test(index), "barber residue still present");
ok(index.includes('type="speculationrules"'), "speculationrules missing");
ok(index.includes('rel="prefetch"'), "prefetch links missing");
ok(index.includes("js/main.js"), "main.js module missing");

const siteData = read("js/site-data.js");
ok(siteData.includes("export const siteData"), "siteData export missing");
ok(siteData.includes("reviews:"), "reviews key missing");
ok(siteData.includes("services:"), "services key missing");
ok(siteData.includes("faq:"), "faq key missing");

const bind = read("js/site-bind.js");
ok(bind.includes("bindSiteData"), "bindSiteData missing");
ok(bind.includes("data-ms-field"), "bind uses data-ms-field");
ok(bind.includes("footer-services"), "bind footer-services missing");
ok(bind.includes("row.day") || bind.includes("row.days"), "bind hours day shape missing");
ok(bind.includes("row.time") || bind.includes("row.hours"), "bind hours time shape missing");

const main = read("js/main.js");
ok(main.includes("bindSiteData"), "main.js does not bind site data");

const tokens = read("css/tokens.css");
ok(tokens.includes("@font-face"), "@font-face missing");
ok(tokens.includes("font-display: swap"), "font-display swap missing");

const cssFiles = [
  "css/base.css",
  "css/header.css",
  "css/drawer.css",
  "css/browse.css",
  "css/faq.css",
  "css/site.css",
];
const styles = cssFiles.map(read).join("\n");
ok(!/font-weight:\s*800/.test(styles), "font-weight 800 still present");
ok(styles.includes("text-wrap: balance"), "text-wrap balance missing");
ok(styles.includes("corner-shape: squircle"), "corner-shape squircle missing");
ok(styles.includes("min-width: 44px"), "44px hit targets missing");
ok(!styles.includes("scale(1.03)"), "btn hover scale still present");

const jsBundle = ["js/main.js", "js/overlays.js", "js/errors.js"]
  .filter(exists)
  .map(read)
  .join("\n");
ok(jsBundle.includes("startViewTransition"), "view transitions helper missing");
ok(jsBundle.includes("showSiteError") || jsBundle.includes("initErrors"), "site error helper missing");

if (failures.length) {
  console.error("Smoke failed:");
  failures.forEach((f) => console.error("- " + f));
  process.exit(1);
}
console.log("Smoke OK");
