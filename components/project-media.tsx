import { Maximize2 } from "lucide-react";
import { MediaFrame } from "@/components/media-frame";
import { MediaVisual } from "@/components/media-visual";
import { getDictionary, type Lang } from "@/lib/i18n";
import type { ProjectWithAvailability } from "@/lib/projects";

interface ProjectMediaProps {
  project: ProjectWithAvailability;
  lang: Lang;
}

export function ProjectMedia({ project, lang }: ProjectMediaProps) {
  const t = getDictionary(lang);
  const primaryImage = project.images[0];

  return (
    <div className="project-media-group">
      <MediaFrame
        projectKey={project.slug}
        index={0}
        caption={primaryImage.caption}
        title={project.title}
        lang={lang}
      >
        <MediaVisual image={primaryImage} sizes="(min-width: 768px) 44vw, 100vw" />
      </MediaFrame>

      <div className="media-captions">
        {project.images.map((image, imageIndex) => (
          <button
            key={image.src}
            type="button"
            className="media-caption"
            data-media-project={project.slug}
            data-media-index={imageIndex}
          >
            <span className="sr-only">{t.media.expand} </span>
            <span className="media-caption-index">
              {String(imageIndex + 1).padStart(2, "0")}
            </span>
            <span>{image.caption}</span>
            <Maximize2 size={10} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
