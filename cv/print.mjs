// Prints cv.html to public/CV_Pascal_Fritz_EN.pdf (A4, one page).
// Run from the repo root: node cv/print.mjs  (needs Playwright: npx playwright install chromium)
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
const here = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
await p.goto("file://" + path.join(here, "cv.html"), { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: path.join(here, "../public/CV_Pascal_Fritz_EN.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
await b.close();
