import { Kicker } from "@/components/kicker";
import { PortfolioFilters } from "@/components/portfolio-filters";
import { ProjectCard } from "@/components/project-card";
import { getDictionary, type Lang } from "@/lib/i18n";
import type { FilterOption, ProjectWithAvailability } from "@/lib/projects";

export function Portfolio({
  projects,
  filterOptions,
  lang,
}: {
  projects: ProjectWithAvailability[];
  filterOptions: FilterOption[];
  lang: Lang;
}) {
  const t = getDictionary(lang);

  return (
    <section id="portafolio" className="section portfolio-section" aria-labelledby="portfolio-title">
      <div className="shell">
        <div className="section-head">
          <div className="section-head-main">
            <Kicker text={t.portfolio.kicker} />
            <h2 id="portfolio-title" className="section-title">
              {t.portfolio.titleLine1}
              <br />
              {t.portfolio.titleLine2}
            </h2>
          </div>
          <p className="section-note">{t.portfolio.note}</p>
        </div>

        <PortfolioFilters lang={lang} options={filterOptions} />

        <div
          id="proyectos-panel"
          className="project-grid"
          data-active-filter="all"
          role="tabpanel"
          aria-label={t.portfolio.gridAria}
          tabIndex={-1}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
