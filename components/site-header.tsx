"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeControls } from "@/components/theme-controls";
import { getDictionary, type Lang } from "@/lib/i18n";
import type { FilterValue } from "@/lib/projects";

type NavItem = {
  label: string;
  href: string;
  filter?: Exclude<FilterValue, "all">;
};

function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const navItems: NavItem[] = [
    { label: t.nav.links.demo, href: "#demo-destacada" },
    { label: t.nav.links.saas, href: "#portafolio", filter: "saas" },
    { label: t.nav.links.wordpress, href: "#portafolio", filter: "web" },
    { label: t.nav.links.methodology, href: "#metodologia" },
  ];

  useEffect(() => {
    let frame = 0;
    let maxScroll = 0;

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const update = () => {
      frame = 0;
      if (!maxScroll) measure();
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > 8);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      maxScroll = 0;
      onScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      triggerRef.current?.focus();
    };
  }, [open]);

  const handleNavClick = (filter?: NavItem["filter"]) => {
    return (event: React.MouseEvent<HTMLAnchorElement>) => {
      setOpen(false);

      if (!filter) return;

      event.preventDefault();
      window.dispatchEvent(new CustomEvent("portfolio:filter", { detail: filter }));
      window.requestAnimationFrame(() => scrollToId("portafolio"));
    };
  };

  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <div className="shell header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            FM
          </span>
          <span className="brand-name">{t.nav.brandName}</span>
          <span className="brand-badge">{t.nav.brandBadge}</span>
          <span className="sr-only">{t.nav.homeAria}</span>
        </a>

        <nav className="desktop-nav" aria-label={t.nav.mainLabel}>
          {navItems.map((item) => (
            <a
              key={item.label}
              className="nav-link"
              href={item.href}
              onClick={handleNavClick(item.filter)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeControls variant="header" lang={lang} />
          <LanguageToggle lang={lang} variant="header" />

          <a className="btn btn--primary btn--sm header-cta" href="#demo-destacada">
            {t.nav.cta}
            <ArrowRight size={14} aria-hidden="true" />
          </a>

          <button
            ref={triggerRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <span ref={progressRef} className="header-progress" aria-hidden="true" />

      {open ? (
        <div
          ref={panelRef}
          id="menu-movil"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-title"
        >
          <div className="mobile-menu-top">
            <span className="brand">
              <span className="brand-name">{t.nav.brandName}</span>
              <span className="brand-badge">{t.nav.brandBadge}</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              aria-label={t.nav.menuClose}
              onClick={() => setOpen(false)}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <h2 id="menu-title" className="sr-only">
            {t.nav.menuTitle}
          </h2>

          <nav className="mobile-nav" aria-label={t.nav.mobileLabel}>
            {navItems.map((item) => (
              <a
                key={item.label}
                className="mobile-nav-link"
                href={item.href}
                onClick={handleNavClick(item.filter)}
              >
                <span>{item.label}</span>
                <ArrowRight size={20} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu-foot">
            <ThemeControls variant="menu" lang={lang} />
            <LanguageToggle lang={lang} variant="menu" />

            <a
              className="btn btn--primary btn--block"
              href="#demo-destacada"
              onClick={() => setOpen(false)}
            >
              {t.nav.cta}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <p className="mobile-menu-note">{t.nav.menuNote}</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
