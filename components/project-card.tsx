import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "@/components/project-media";
import type { ProjectWithAvailability } from "@/lib/projects";

interface ProjectCardProps {
  project: ProjectWithAvailability;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article
      className="project-card"
      data-category={project.category}
      style={{ "--i": index } as CSSProperties}
    >
      <div className="project-topline">
        <span className="project-index">{project.index}</span>
        <span className="project-category">{project.categoryLabel}</span>
      </div>

      <ProjectMedia project={project} />

      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <ul className="project-tags" aria-label="Tecnologías utilizadas">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <a
        className="project-link"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {project.linkLabel}
        <span className="sr-only">
          : {project.title} (se abre en una nueva pestaña)
        </span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>
    </article>
  );
}
