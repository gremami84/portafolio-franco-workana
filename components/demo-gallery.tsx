import type { ReactNode } from "react";
import { MediaFrame } from "@/components/media-frame";
import { getDictionary, type Lang } from "@/lib/i18n";
import type { ImageWithAvailability } from "@/lib/projects";

interface DemoGalleryProps {
  projectKey: string;
  images: ImageWithAvailability[];
  visuals: ReactNode[];
  title: string;
  lang: Lang;
}

export function DemoGallery({ projectKey, images, visuals, title, lang }: DemoGalleryProps) {
  const t = getDictionary(lang);

  return (
    <div className="demo-gallery" role="group" aria-label={t.demoSection.galleryAria}>
      {images.map((image, index) => (
        <figure className="demo-shot" key={image.src}>
          <MediaFrame
            projectKey={projectKey}
            index={index}
            caption={image.caption}
            title={title}
            lang={lang}
          >
            {visuals[index]}
          </MediaFrame>
          <figcaption>
            <span className="demo-shot-index">{String(index + 1).padStart(2, "0")}</span>
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
