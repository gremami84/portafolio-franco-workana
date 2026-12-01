import Image from "next/image";
import { SafeImage } from "@/components/safe-image";
import type { ImageWithAvailability } from "@/lib/projects";

interface MediaVisualProps {
  image: ImageWithAvailability;
  priority?: boolean;
  sizes?: string;
}

/**
 * Server-rendered media. If the real screenshot is not present yet, the
 * pre-rendered schematic fallback is used instead, so there is never a broken
 * image.
 */
export function MediaVisual({ image, priority = false, sizes }: MediaVisualProps) {
  if (!image.available) {
    return (
      <Image
        src={image.fallbackSrc}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="media-img media-img--fallback"
      />
    );
  }

  return <SafeImage image={image} priority={priority} sizes={sizes} />;
}
