import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE);

const BASE = process.env.QA_BASE ?? "http://127.0.0.1:3100";
const shots = path.resolve(".design/theme-shots");
fs.mkdirSync(shots, { recursive: true });

const report = {
  consoleErrors: [],
  pageErrors: [],
  failedRequests: [],
  initial: {},
  theme: {},
  images: {},
  header: [],
  menu: {},
  catalog: {},
  lightbox: {},
  layouts: [],
};

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
  args: ["--disable-crash-reporter", "--no-first-run"],
});

function watch(page, label) {
  page.on("console", (message) => {
    if (message.type() === "error") report.consoleErrors.push(`[${label}] ${message.text()}`);
  });
  page.on("pageerror", (error) => report.pageErrors.push(`[${label}] ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) report.failedRequests.push(`${response.status()} ${response.url()}`);
  });
}

async function themeState(page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    const body = getComputedStyle(document.body);
    const meta = document.querySelector('meta[name="theme-color"]');
    return {
      mode: root.dataset.mode,
      accent: root.dataset.accent,
      colorScheme: getComputedStyle(root).colorScheme,
      bodyBackground: body.backgroundColor,
      bodyColor: body.color,
      accentVar: getComputedStyle(root).getPropertyValue("--color-accent").trim(),
      paperVar: getComputedStyle(root).getPropertyValue("--color-paper").trim(),
      themeColor: meta?.getAttribute("content"),
      storedMode: localStorage.getItem("fm-mode"),
      storedAccent: localStorage.getItem("fm-accent"),
    };
  });
}

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: "dark",
  });
  const page = await context.newPage();
  watch(page, "desktop");

  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.mouse.move(0, 0);

  report.initial = await themeState(page);
  await page.screenshot({ path: path.join(shots, "01-dark-fold.png") });

  // Real images load when the portfolio enters the viewport.
  await page.locator("#portafolio").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  report.images = await page.evaluate(() => {
    const images = [...document.querySelectorAll(".media-frame img")];
    return {
      count: images.length,
      fallbackCount: document.querySelectorAll(".media-img--fallback").length,
      samples: images.slice(0, 4).map((image) => ({
        src: image.getAttribute("src")?.slice(0, 90),
        alt: image.getAttribute("alt"),
        natural: `${image.naturalWidth}x${image.naturalHeight}`,
        loaded: image.complete,
      })),
      frames: [...document.querySelectorAll(".media-frame")].slice(0, 4).map((frame) => {
        const rect = frame.getBoundingClientRect();
        return { width: Math.round(rect.width), height: Math.round(rect.height) };
      }),
    };
  });
  await page.screenshot({ path: path.join(shots, "02-dark-portfolio.png") });

  await page.locator("#demo-destacada").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.locator("#demo-destacada").screenshot({ path: path.join(shots, "03-dark-demo.png") });

  report.catalog = await page.evaluate(() => {
    const link = document.querySelector(".demo-catalog-link");
    const note = document.querySelector(".demo-catalog-note");
    return link
      ? {
          text: link.textContent?.replace(/\s+/g, " ").trim(),
          href: link.getAttribute("href"),
          target: link.getAttribute("target"),
          rel: link.getAttribute("rel"),
          note: note?.textContent?.replace(/\s+/g, " ").trim(),
        }
      : null;
  });

  await page.locator(".mode-switch").click();
  await page.waitForTimeout(450);
  report.theme.light = await themeState(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(shots, "04-light-fold.png") });

  await page.locator('.theme-controls--header .accent-option[data-accent-option="amber"]').click();
  await page.waitForTimeout(450);
  report.theme.amberLight = await themeState(page);
  await page.screenshot({ path: path.join(shots, "05-amber-light-fold.png") });

  await page.locator(".mode-switch").click();
  await page.waitForTimeout(450);
  report.theme.amberDark = await themeState(page);
  await page.locator("#demo-destacada").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.locator("#demo-destacada").screenshot({ path: path.join(shots, "06-amber-dark-demo.png") });
  await page.locator("#portafolio").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(shots, "07-amber-dark-portfolio.png") });

  report.lightbox = await page.evaluate(() => {
    const media = document.querySelector(".media-frame");
    return media ? { aspect: getComputedStyle(media).aspectRatio } : null;
  });
  await page.locator("#portafolio .media-hit").first().click();
  await page.waitForSelector(".lightbox");
  await page.waitForTimeout(400);
  report.lightbox.open = await page.locator(".lightbox").isVisible();
  report.lightbox.media = await page.locator(".lightbox-media").evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const image = element.querySelector("img");
    return {
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      imageSrc: image?.getAttribute("src")?.slice(0, 100),
      objectFit: image ? getComputedStyle(image).objectFit : null,
    };
  });
  await page.screenshot({ path: path.join(shots, "08-dark-lightbox.png") });
  await page.locator(".lightbox-close").click();
  await page.waitForTimeout(300);

  // Persistence after reload.
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  report.theme.afterReload = await themeState(page);

  // Header geometry at key widths.
  for (const width of [360, 390, 768, 1024, 1120, 1200, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(250);
    report.header.push(
      await page.evaluate(() => {
        const visible = (selector) => {
          const element = document.querySelector(selector);
          if (!element) return false;
          return getComputedStyle(element).display !== "none";
        };
        const actions = document.querySelector(".header-actions")?.getBoundingClientRect();
        return {
          width: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          cta: visible(".header-cta"),
          accentPicker: visible(".theme-controls--header .accent-picker"),
          nav: visible(".desktop-nav"),
          menu: visible(".menu-toggle"),
          actionsRight: actions ? Math.round(actions.right) : null,
          actionsWidth: actions ? Math.round(actions.width) : null,
        };
      }),
    );
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(shots, "09-desktop-full.png"), fullPage: true });

  await context.close();

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    colorScheme: "dark",
    isMobile: true,
    hasTouch: true,
  });
  const mpage = await mobile.newPage();
  watch(mpage, "mobile");
  await mpage.goto(BASE, { waitUntil: "networkidle" });
  await mpage.evaluate(() => document.fonts.ready);
  await mpage.waitForTimeout(500);
  await mpage.screenshot({ path: path.join(shots, "10-mobile-dark-fold.png") });

  await mpage.locator(".menu-toggle").click();
  await mpage.waitForTimeout(400);
  report.menu = {
    open: await mpage.locator(".mobile-menu").isVisible(),
    themeControls: await mpage.locator(".theme-controls--menu").isVisible(),
    accentOptions: await mpage.locator(".theme-controls--menu .accent-option").count(),
    modeSwitch: await mpage.locator(".theme-controls--menu .mode-switch").isVisible(),
  };
  await mpage.screenshot({ path: path.join(shots, "11-mobile-menu-dark.png") });

  await mpage.locator('.theme-controls--menu .accent-option[data-accent-option="graphite"]').click();
  await mpage.waitForTimeout(350);
  report.menu.afterAccent = await themeState(mpage);
  await mpage.locator(".menu-close").click();
  await mpage.waitForTimeout(300);

  await mpage.locator("#demo-destacada").scrollIntoViewIfNeeded();
  await mpage.waitForTimeout(600);
  await mpage.screenshot({ path: path.join(shots, "12-mobile-dark-demo.png") });
  await mpage.locator("#portafolio").scrollIntoViewIfNeeded();
  await mpage.waitForTimeout(700);
  await mpage.screenshot({ path: path.join(shots, "13-mobile-dark-portfolio.png") });
  await mpage.screenshot({ path: path.join(shots, "14-mobile-dark-full.png"), fullPage: true });

  await mobile.close();

  report.ok =
    report.consoleErrors.length === 0 &&
    report.pageErrors.length === 0 &&
    report.failedRequests.length === 0 &&
    report.header.every((entry) => entry.scrollWidth === entry.width) &&
    report.catalog?.href === "https://paula-m-control-app.vercel.app/catalogo/couture-boutique" &&
    report.catalog?.target === "_blank" &&
    report.catalog?.rel === "noopener noreferrer" &&
    report.images.count >= 9 &&
    report.images.fallbackCount === 0;
} catch (error) {
  report.fatal = error.stack ?? String(error);
} finally {
  await browser.close();
  fs.writeFileSync(path.join(shots, "theme-qa.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}
