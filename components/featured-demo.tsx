import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { DemoGallery } from "@/components/demo-gallery";
import { Kicker } from "@/components/kicker";
import { MediaVisual } from "@/components/media-visual";
import { getDictionary, type Lang } from "@/lib/i18n";
import type { FeaturedWithAvailability } from "@/lib/projects";

export function FeaturedDemo({
  demo,
  lang,
}: {
  demo: FeaturedWithAvailability;
  lang: Lang;
}) {
  const t = getDictionary(lang);
  const visuals = demo.images.map((image, index) => (
    <MediaVisual
      key={image.src}
      image={image}
      sizes={index === 0 ? "(min-width: 1024px) 40vw, 90vw" : "(min-width: 1024px) 20vw, 45vw"}
    />
  ));

  return (
    <section
      id="demo-destacada"
      className="section demo-section"
      aria-labelledby="demo-title"
    >
      <div className="shell">
        <div className="section-rail">
          <Kicker text={t.demoSection.kicker} />
          <span className="section-rail-note">{t.demoSection.note}</span>
        </div>

        <div className="demo-card">
          <span className="reg-mark reg-mark--tl" aria-hidden="true" />
          <span className="reg-mark reg-mark--tr" aria-hidden="true" />
          <span className="reg-mark reg-mark--bl" aria-hidden="true" />
          <span className="reg-mark reg-mark--br" aria-hidden="true" />

          <div className="demo-grid">
            <div className="demo-copy">
              <p className="demo-badge">
                <span className="live-dot" aria-hidden="true" />
                {t.demoSection.badge}
              </p>

              <h2 id="demo-title" className="demo-title">
                {demo.title}
              </h2>

              <p className="demo-lede">{demo.description}</p>

              <ul className="demo-tags" aria-label={t.portfolio.technologiesAria}>
                {demo.tags.map((tag) => (
                  <li className="tag" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="demo-actions">
                <a
                  className="btn btn--light"
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.demoSection.demoCta}
                  <span className="sr-only"> ({t.portfolio.newTab})</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="demo-secondary" href="#portafolio">
                  {t.demoSection.otherPlatforms}
                  <ArrowDownRight size={12} aria-hidden="true" />
                </a>
              </div>

              <div className="demo-catalog">
                <span className="demo-catalog-eyebrow">{t.demoSection.catalog.eyebrow}</span>
                <a
                  className="demo-catalog-link"
                  href={demo.catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.demoSection.catalog.label}
                  <span className="sr-only"> ({t.portfolio.newTab})</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <p className="demo-catalog-note">{t.demoSection.catalog.note}</p>
              </div>
            </div>

            <DemoGallery
              projectKey={demo.key}
              images={demo.images}
              visuals={visuals}
              title={demo.title}
              lang={lang}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
