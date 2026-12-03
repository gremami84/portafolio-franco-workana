import { ArrowDown, ArrowRight } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";

export function Hero({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.hero.eyebrow.map((segment, index) => (
                <span className="hero-eyebrow-item" key={segment}>
                  {index > 0 ? (
                    <span className="eyebrow-sep" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  <span className="eyebrow-segment">{segment}</span>
                </span>
              ))}
            </p>

            <h1 id="hero-title" className="hero-title">
              {t.hero.titleStart}{" "}
              <span className="hero-finish">{t.hero.titleAccent}</span>
            </h1>

            <p className="hero-lede">{t.hero.lede}</p>

            <div className="hero-actions">
              <a className="btn btn--primary" href="#demo-destacada">
                {t.hero.primaryCta}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="btn btn--ghost" href="#portafolio">
                {t.hero.secondaryCta}
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="hero-aside" aria-label={t.hero.fiche.aria}>
            <div className="hero-rail" aria-hidden="true">
              <span>{t.hero.rail.index}</span>
              <span className="hero-rail-line" />
              <span>{t.hero.rail.year}</span>
            </div>

            <div className="hero-fiche">
              <div className="fiche-head">
                <span>{t.hero.fiche.title}</span>
                <span className="fiche-status">
                  <span className="status-dot" aria-hidden="true" />
                  {t.hero.fiche.status}
                </span>
              </div>

              <dl className="fiche-list">
                {t.hero.fiche.rows.map((row) => (
                  <div className="fiche-row" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="fiche-foot">{t.hero.fiche.foot}</p>
            </div>
          </aside>
        </div>

        <dl className="metrics" aria-label={t.hero.metricsAria}>
          {t.hero.metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <dt className="metric-label">{metric.label}</dt>
              <dd className="metric-value">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
