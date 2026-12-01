import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { DemoGallery } from "@/components/demo-gallery";
import { MediaVisual } from "@/components/media-visual";
import type { FeaturedWithAvailability } from "@/lib/projects";

export function FeaturedDemo({ demo }: { demo: FeaturedWithAvailability }) {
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
          <p className="kicker">
            <span className="kicker-index">02</span>
            <span className="kicker-sep" aria-hidden="true">
              /
            </span>
            Demo destacada
          </p>
          <span className="section-rail-note">Sistema real · Datos simulados · Modo lectura</span>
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
                {demo.badge}
              </p>

              <h2 id="demo-title" className="demo-title">
                {demo.title}
              </h2>

              <p className="demo-lede">{demo.description}</p>

              <ul className="demo-tags" aria-label="Stack de la demo">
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
                  Abrir Demo Interactiva
                  <span className="sr-only"> (se abre en una nueva pestaña)</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="demo-secondary" href="#portafolio">
                  Ver otras plataformas
                  <ArrowDownRight size={12} aria-hidden="true" />
                </a>
              </div>

              <div className="demo-catalog">
                <span className="demo-catalog-eyebrow">{demo.catalog.eyebrow}</span>
                <a
                  className="demo-catalog-link"
                  href={demo.catalog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {demo.catalog.label}
                  <span className="sr-only"> (se abre en una nueva pestaña)</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <p className="demo-catalog-note">{demo.catalog.note}</p>
              </div>
            </div>

            <DemoGallery
              projectKey="demo-paula"
              images={demo.images}
              visuals={visuals}
              title={demo.title}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
