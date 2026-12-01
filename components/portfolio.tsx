import { PortfolioFilters } from "@/components/portfolio-filters";
import { ProjectCard } from "@/components/project-card";
import type { ProjectWithAvailability } from "@/lib/projects";

export function Portfolio({ projects }: { projects: ProjectWithAvailability[] }) {
  return (
    <section id="portafolio" className="section portfolio-section" aria-labelledby="portfolio-title">
      <div className="shell">
        <div className="section-head">
          <div className="section-head-main">
            <p className="kicker">
              <span className="kicker-index">03</span>
              <span className="kicker-sep" aria-hidden="true">
                /
              </span>
              Portafolio
            </p>
            <h2 id="portfolio-title" className="section-title">
              Sistemas y sitios
              <br />
              en producción.
            </h2>
          </div>
          <p className="section-note">
            Plataformas SaaS y sitios WordPress desplegados. Filtrá por tipo de proyecto y ampliá
            cada captura.
          </p>
        </div>

        <PortfolioFilters />

        <div
          id="proyectos-panel"
          className="project-grid"
          data-active-filter="all"
          role="tabpanel"
          aria-label="Proyectos del portafolio"
          tabIndex={-1}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
