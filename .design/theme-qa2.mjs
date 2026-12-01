import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE);
const BASE = process.env.QA_BASE ?? "http://127.0.0.1:3100";
const shots = path.resolve(".design/theme-shots");
fs.mkdirSync(shots, { recursive: true });

const report = { errors: [], headers: [], lightbox: {}, images: [] };
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: "light",
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") report.errors.push(message.text());
  });
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  await page.locator("#portafolio").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await page.locator("#portafolio .media-hit").first().click();
  await page.waitForSelector(".lightbox");
  await page.waitForFunction(() => {
    const image = document.querySelector(".lightbox-img");
    return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
  }, null, { timeout: 15000 });
  await page.waitForTimeout(300);
  report.lightbox = await page.locator(".lightbox-media").evaluate((element) => {
    const image = element.querySelector("img");
    const rect = element.getBoundingClientRect();
    return {
      frame: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
      natural: image ? `${image.naturalWidth}x${image.naturalHeight}` : null,
      currentSrc: image?.getAttribute("currentSrc")?.slice(0, 110),
      objectFit: image ? getComputedStyle(image).objectFit : null,
    };
  });
  await page.screenshot({ path: path.join(shots, "15-lightbox-loaded.png") });
  await page.locator(".lightbox-close").click();
  await page.waitForTimeout(300);

  await page.locator("#demo-destacada").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  report.images = await page.locator("#demo-destacada .media-frame img").evaluateAll((images) =>
    images.map((image) => {
      const rect = image.getBoundingClientRect();
      return {
        display: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
        natural: `${image.naturalWidth}x${image.naturalHeight}`,
        currentSrc: image.getAttribute("currentSrc")?.slice(0, 90),
      };
    }),
  );

  for (const width of [1024, 1120, 1200, 360]) {
    await page.setViewportSize({ width, height: width === 360 ? 800 : 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(350);
    report.headers.push(
      await page.evaluate(() => {
        const rect = (selector) => {
          const element = document.querySelector(selector);
          if (!element) return null;
          const box = element.getBoundingClientRect();
          return {
            display: getComputedStyle(element).display !== "none",
            left: Math.round(box.left),
            right: Math.round(box.right),
            width: Math.round(box.width),
          };
        };
        return {
          viewport: window.innerWidth,
          brand: rect(".brand"),
          nav: rect(".desktop-nav"),
          actions: rect(".header-actions"),
          cta: rect(".header-cta"),
          mode: rect(".theme-controls--header .mode-switch"),
          accents: rect(".theme-controls--header .accent-picker"),
          menu: rect(".menu-toggle"),
          overflow: document.documentElement.scrollWidth > window.innerWidth,
        };
      }),
    );
    await page.screenshot({ path: path.join(shots, `16-header-${width}.png`) });
  }

  await context.close();
  report.ok = report.errors.length === 0 && report.lightbox.natural !== null;
  console.log(JSON.stringify(report, null, 2));
} catch (error) {
  report.fatal = error.stack ?? String(error);
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
  fs.writeFileSync(path.join(shots, "theme-qa2.json"), JSON.stringify(report, null, 2));
}
