import type { ReactNode } from "react";
import { MediaFrame } from "@/components/media-frame";
import type { ImageWithAvailability } from "@/lib/projects";

interface DemoGalleryProps {
  projectKey: string;
  images: ImageWithAvailability[];
  visuals: ReactNode[];
  title: string;
}

export function DemoGallery({ projectKey, images, visuals, title }: DemoGalleryProps) {
  return (
    <div className="demo-gallery" role="group" aria-label="Capturas de la demo interactiva">
      {images.map((image, index) => (
        <figure className="demo-shot" key={image.src}>
          <MediaFrame
            projectKey={projectKey}
            index={index}
            caption={image.caption}
            title={title}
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
