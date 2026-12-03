"use client";

import { getDictionary, type Lang } from "@/lib/i18n";

interface LanguageToggleProps {
  lang: Lang;
  variant?: "header" | "menu";
}

export function LanguageToggle({ lang, variant = "header" }: LanguageToggleProps) {
  const t = getDictionary(lang);

  const handleSelect = (target: Lang) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (target === lang) {
      event.preventDefault();
      return;
    }

    try {
      window.localStorage.setItem("portfolio-lang", target);
    } catch {
      /* Storage can be unavailable; the URL still changes the language. */
    }
    document.documentElement.lang = target;
    document.documentElement.dataset.lang = target;
  };

  return (
    <div className={`language-controls language-controls--${variant}`}>
      {variant === "menu" ? (
        <span className="language-controls-title">{t.language.selectorLabel}</span>
      ) : null}
      <div className="language-toggle" role="group" aria-label={t.language.selectorLabel}>
        <a
          className={`language-option ${lang === "es" ? "is-active" : ""}`}
          href="/"
          hrefLang="es"
          aria-current={lang === "es" ? "page" : undefined}
          title={t.language.spanish}
          onClick={handleSelect("es")}
        >
          {t.language.es}
          <span className="sr-only"> {t.language.spanish}</span>
        </a>
        <span className="language-separator" aria-hidden="true">
          /
        </span>
        <a
          className={`language-option ${lang === "en" ? "is-active" : ""}`}
          href="/en"
          hrefLang="en"
          aria-current={lang === "en" ? "page" : undefined}
          title={t.language.english}
          onClick={handleSelect("en")}
        >
          {t.language.en}
          <span className="sr-only"> {t.language.english}</span>
        </a>
      </div>
    </div>
  );
}
