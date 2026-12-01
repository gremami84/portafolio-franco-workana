import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE);

const BASE = process.env.QA_BASE ?? "http://127.0.0.1:3100";
const CHROME = process.env.CHROME_PATH;
const shots = path.resolve(".design/shots");
fs.mkdirSync(shots, { recursive: true });

const report = {
  consoleErrors: [],
  pageErrors: [],
  failedRequests: [],
  desktop: {},
  mobile: {},
  interactions: {},
  links: {},
  a11y: {},
  text: {},
  performance: {},
};

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--disable-crash-reporter", "--no-first-run"],
});

function watch(page, label) {
  page.on("console", (message) => {
    if (message.type() === "error") report.consoleErrors.push(`[${label}] ${message.text()}`);
  });
  page.on("pageerror", (error) => {
    report.pageErrors.push(`[${label}] ${error.message}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      report.failedRequests.push(`[${label}] ${response.status()} ${response.url()}`);
    }
  });
}

async function measureLayout(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const elements = [...document.querySelectorAll("body *")];
    const overflowing = elements
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && (rect.right > doc.clientWidth + 1 || rect.left < -1);
      })
      .slice(0, 12)
      .map((element) => ({
        tag: element.tagName,
        className:
          typeof element.className === "string" ? element.className.slice(0, 70) : String(element.tagName),
        left: Math.round(element.getBoundingClientRect().left),
        right: Math.round(element.getBoundingClientRect().right),
      }));

    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      scrollHeight: doc.scrollHeight,
      viewport: { width: window.innerWidth, height: window.innerHeight },
      bodyFont: getComputedStyle(document.body).fontFamily,
      sections: [...document.querySelectorAll("main > section, body > footer")].map((section) => ({
        id: section.id || section.tagName.toLowerCase(),
        top: Math.round(section.getBoundingClientRect().top + window.scrollY),
        height: Math.round(section.getBoundingClientRect().height),
      })),
      overflowing,
    };
  });
}

async function measureA11y(page) {
  return page.evaluate(() => {
    const accessibleName = (element) =>
      (
        element.getAttribute("aria-label") ||
        element.getAttribute("title") ||
        element.innerText ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim();

    const buttons = [...document.querySelectorAll("button")];
    const links = [...document.querySelectorAll("a[href]")];
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    const headings = [...document.querySelectorAll("h1, h2, h3, h4")].map((heading) => ({
      level: heading.tagName,
      text: heading.innerText.replace(/\s+/g, " ").trim(),
    }));

    return {
      h1: [...document.querySelectorAll("h1")].map((heading) =>
        heading.innerText.replace(/\s+/g, " ").trim(),
      ),
      headings,
      buttonsWithoutName: buttons.filter((button) => accessibleName(button) === "").length,
      linksWithoutName: links.filter((link) => accessibleName(link) === "").length,
      imagesWithoutAlt: [...document.images].filter((image) => !image.hasAttribute("alt")).length,
      forms: document.querySelectorAll("form").length,
      duplicateIds: [...new Set(duplicates)],
      landmarks: {
        header: document.querySelectorAll("header").length,
        main: document.querySelectorAll("main").length,
        footer: document.querySelectorAll("footer").length,
        nav: document.querySelectorAll("nav").length,
      },
      tabbableSmallTargets: buttons
        .filter((button) => {
          const rect = button.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.height < 32;
        })
        .map((button) => ({
          name: accessibleName(button).slice(0, 40),
          height: Math.round(button.getBoundingClientRect().height),
        }))
        .slice(0, 12),
    };
  });
}

const requiredText = [
  "Franco Maldonado",
  "Full-Stack & SaaS",
  "Demo en Vivo",
  "Sistemas SaaS",
  "WordPress",
  "Metodología",
  "Ver Demo Interactiva",
  "Arquitectura SaaS · PWAs · WordPress & E-commerce",
  "Aplicaciones Web, Plataformas SaaS y Sitios WordPress listos para producir.",
  "Diseño y desarrollo sistemas multiusuario con paneles SuperAdmin, roles y permisos, métricas en tiempo real e integraciones con IA y pasarelas de pago. Primer prototipo funcional navegable en 72 horas.",
  "Probar Demo Interactiva en Vivo",
  "Explorar Proyectos",
  "Primer prototipo funcional",
  "Arquitecturas SaaS & SuperAdmin",
  "Despliegue en producción",
  "DEMO INTERACTIVA · ACCESO SIN REGISTRO",
  "Paula M Control — SaaS de Ventas, Caja y Catálogo Vivo",
  "Explorá un sistema comercial completo funcionando en modo lectura con datos simulados. Alterná entre la vista de cliente (catálogo inteligente con búsqueda por campaña y armado de pedido) y el panel de gestión (ventas del día, ticket promedio y arqueo de caja).",
  "Catálogo Vivo",
  "Control de Caja",
  "Todos (6)",
  "SaaS & Sistemas (4)",
  "WordPress & Web (2)",
  "Gestión GADU — SaaS Multi-Empresa de Gestión Operativa",
  "Gadu Sorteos — Plataforma SaaS Multi-Organizador Verificable",
  "Gremami P2P — Plataforma Logística por Roles",
  "ELIMA HUB — PWA de Agenda y Gestión de Turnos",
  "Estudio Jurídico Barone & Asociados — Web Corporativa",
  "Estudio Jurídico Dr. Leonardo A. Lagroto — Web Corporativa",
  "Ver plataforma",
  "Visitar sitio en vivo",
  "Arquitectura SaaS & SuperAdmin",
  "PWAs Instalables",
  "WordPress & WooCommerce",
  "Integraciones & IA",
  "Definición de Alcance (24 hs)",
  "Prototipo Navegable (72 hs)",
  "Despliegue y Entrega",
  "© 2026 Franco Maldonado · Portafolio de Desarrollo Web & SaaS",
];

try {
  /* ------------------------------------------------------------- desktop */
  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await desktop.newPage();
  watch(page, "desktop");

  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  await page.mouse.move(0, 0);

  report.desktop.layout = await measureLayout(page);
  report.desktop.a11y = await measureA11y(page);

  const bodyText = (await page.locator("body").innerText()).replace(/\s+/g, " ").trim();
  fs.writeFileSync(path.join(shots, "page-text.txt"), bodyText, "utf8");
  report.text.missing = requiredText.filter((text) => !bodyText.includes(text));
  report.text.checked = requiredText.length;

  report.links = await page.evaluate(() => {
    const all = [...document.querySelectorAll("a[href]")].map((link) => ({
      href: link.href,
      text: link.innerText.replace(/\s+/g, " ").trim(),
      target: link.getAttribute("target"),
      rel: link.getAttribute("rel"),
    }));

    return {
      total: all.length,
      internal: all.filter((link) => link.href.startsWith(window.location.origin)).length,
      external: all
        .filter((link) => !link.href.startsWith(window.location.origin))
        .map((link) => ({ href: link.href, text: link.text, target: link.target, rel: link.rel })),
      mailtoOrTel: all.filter((link) => /^(mailto|tel):/i.test(link.href)).length,
    };
  });

  await page.screenshot({ path: path.join(shots, "desktop-fold.png") });
  await page.locator("#top").screenshot({ path: path.join(shots, "desktop-hero.png") });
  await page.locator("#demo-destacada").screenshot({ path: path.join(shots, "desktop-demo.png") });
  await page
    .locator("#portafolio")
    .screenshot({ path: path.join(shots, "desktop-portfolio.png") });
  await page
    .locator("#capacidades")
    .screenshot({ path: path.join(shots, "desktop-capabilities.png") });
  await page
    .locator("#metodologia")
    .screenshot({ path: path.join(shots, "desktop-methodology.png") });
  await page.locator("body > footer").screenshot({ path: path.join(shots, "desktop-footer.png") });
  await page.screenshot({ path: path.join(shots, "desktop-full.png"), fullPage: true });

  report.performance = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const resources = performance.getEntriesByType("resource");
    const transfer = resources.reduce((sum, resource) => sum + (resource.transferSize || 0), 0);

    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
      load: Math.round(nav.loadEventEnd),
      resourceCount: resources.length,
      transferKB: Math.round((transfer + (nav.transferSize || 0)) / 1024),
    };
  });

  /* filters */
  const countCards = () => page.locator("#proyectos-panel .project-card:visible").count();
  const activeTab = () => page.locator('.filter-tab[aria-selected="true"]').innerText();

  report.interactions.initialCards = await countCards();

  await page.getByRole("tab", { name: /WordPress & Web/ }).click();
  await page.waitForTimeout(500);
  report.interactions.wordpressCards = await countCards();
  report.interactions.wordpressTab = await activeTab();

  await page.getByRole("tab", { name: /SaaS & Sistemas/ }).click();
  await page.waitForTimeout(500);
  report.interactions.saasCards = await countCards();

  await page.getByRole("tab", { name: /Todos/ }).click();
  await page.waitForTimeout(500);
  report.interactions.allCards = await countCards();

  await page.getByRole("tab", { name: /Todos/ }).focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(400);
  report.interactions.keyboardFilter = {
    active: await activeTab(),
    focused: await page.evaluate(() =>
      document.activeElement?.textContent?.replace(/\s+/g, " ").trim(),
    ),
  };

  await page.getByRole("tab", { name: /Todos/ }).click();
  await page.waitForTimeout(300);

  await page.locator(".desktop-nav").getByText("WordPress", { exact: true }).click();
  await page.waitForTimeout(1200);
  report.interactions.navFilter = {
    active: await activeTab(),
    cards: await countCards(),
    scrollY: await page.evaluate(() => Math.round(window.scrollY)),
    portfolioTop: await page.evaluate(() =>
      Math.round(document.getElementById("portafolio").getBoundingClientRect().top + window.scrollY),
    ),
  };

  /* lightbox */
  await page.getByRole("tab", { name: /Todos/ }).click();
  await page.waitForTimeout(300);
  const firstMedia = page.locator("#proyectos-panel .media-hit").first();
  await firstMedia.scrollIntoViewIfNeeded();
  await firstMedia.click();
  await page.waitForSelector(".lightbox");
  await page.waitForTimeout(300);
  report.interactions.lightboxOpen = await page.locator(".lightbox").isVisible();
  report.interactions.lightboxTitle = await page.locator(".lightbox-context").innerText();
  const counterBefore = await page.locator(".lightbox-counter").innerText();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(250);
  const counterAfter = await page.locator(".lightbox-counter").innerText();
  await page.screenshot({ path: path.join(shots, "desktop-lightbox.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  report.interactions.lightbox = {
    counterBefore,
    counterAfter,
    closed: (await page.locator(".lightbox").count()) === 0,
    focusRestored: await page.evaluate(() =>
      document.activeElement?.classList.contains("media-hit"),
    ),
  };

  /* narrow widths */
  report.widths = [];
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(350);
    const layout = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      headerCtaVisible: (() => {
        const cta = document.querySelector(".header-cta");
        return cta ? getComputedStyle(cta).display !== "none" : false;
      })(),
      navVisible: (() => {
        const nav = document.querySelector(".desktop-nav");
        return nav ? getComputedStyle(nav).display !== "none" : false;
      })(),
    }));
    report.widths.push({ width, ...layout });
  }

  await desktop.close();

  /* -------------------------------------------------------------- mobile */
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  const mpage = await mobile.newPage();
  watch(mpage, "mobile");

  await mpage.goto(BASE, { waitUntil: "networkidle" });
  await mpage.evaluate(() => document.fonts.ready);
  await mpage.waitForTimeout(900);
  await mpage.mouse.move(0, 0);

  report.mobile.layout = await measureLayout(mpage);
  report.mobile.a11y = await measureA11y(mpage);
  await mpage.screenshot({ path: path.join(shots, "mobile-fold.png") });
  await mpage.locator("#top").screenshot({ path: path.join(shots, "mobile-hero.png") });
  await mpage.locator("#demo-destacada").screenshot({ path: path.join(shots, "mobile-demo.png") });
  await mpage
    .locator("#portafolio")
    .screenshot({ path: path.join(shots, "mobile-portfolio.png") });
  await mpage.screenshot({ path: path.join(shots, "mobile-full.png"), fullPage: true });

  await mpage.locator(".menu-toggle").click();
  await mpage.waitForTimeout(450);
  report.mobile.menu = {
    open: await mpage.locator(".mobile-menu").isVisible(),
    expanded: await mpage.locator(".menu-toggle").getAttribute("aria-expanded"),
    links: await mpage.locator(".mobile-nav-link").count(),
    focus: await mpage.evaluate(() => document.activeElement?.className),
  };
  await mpage.screenshot({ path: path.join(shots, "mobile-menu.png") });
  await mpage.keyboard.press("Escape");
  await mpage.waitForTimeout(350);
  report.mobile.menu.closedAfterEscape = !(await mpage.locator(".mobile-menu").isVisible());
  report.mobile.menu.focusAfterClose = await mpage.evaluate(() =>
    document.activeElement?.classList.contains("menu-toggle"),
  );

  await mpage.locator(".filter-bar").scrollIntoViewIfNeeded();
  await mpage.getByRole("tab", { name: /SaaS & Sistemas/ }).click();
  await mpage.waitForTimeout(500);
  report.mobile.filteredCards = await mpage.locator("#proyectos-panel .project-card:visible").count();

  await mpage.getByRole("tab", { name: /Todos/ }).click();
  await mpage.waitForTimeout(300);
  const mMedia = mpage.locator("#proyectos-panel .media-hit").first();
  await mMedia.scrollIntoViewIfNeeded();
  await mMedia.click();
  await mpage.waitForSelector(".lightbox");
  await mpage.waitForTimeout(300);
  await mpage.screenshot({ path: path.join(shots, "mobile-lightbox.png") });
  report.mobile.lightbox = {
    open: await mpage.locator(".lightbox").isVisible(),
    mediaHeight: await mpage.locator(".lightbox-media").evaluate((element) =>
      Math.round(element.getBoundingClientRect().height),
    ),
  };
  await mpage.locator(".lightbox-close").click();
  await mpage.waitForTimeout(300);
  report.mobile.lightbox.closed = !(await mpage.locator(".lightbox").isVisible());

  await mobile.close();

  /* ------------------------------------------------------------ 360 audit */
  const narrow = await browser.newContext({
    viewport: { width: 360, height: 800 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  const npage = await narrow.newPage();
  watch(npage, "360");
  await npage.goto(BASE, { waitUntil: "networkidle" });
  await npage.evaluate(() => document.fonts.ready);
  await npage.waitForTimeout(700);
  report.mobile.narrow = await measureLayout(npage);
  await npage.screenshot({ path: path.join(shots, "mobile-360-fold.png") });
  await npage.screenshot({ path: path.join(shots, "mobile-360-full.png"), fullPage: true });
  await narrow.close();

  report.ok =
    report.consoleErrors.length === 0 &&
    report.pageErrors.length === 0 &&
    report.failedRequests.length === 0 &&
    report.text.missing.length === 0 &&
    report.desktop.layout.scrollWidth === report.desktop.layout.clientWidth &&
    report.mobile.layout.scrollWidth === report.mobile.layout.clientWidth &&
    report.mobile.narrow.scrollWidth === report.mobile.narrow.clientWidth;
} catch (error) {
  report.fatal = error.stack ?? String(error);
} finally {
  await browser.close();
  fs.writeFileSync(path.join(shots, "qa-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}
