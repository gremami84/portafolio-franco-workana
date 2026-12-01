"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageWithAvailability } from "@/lib/projects";

interface SafeImageProps {
  image: ImageWithAvailability;
  priority?: boolean;
  sizes?: string;
}

/**
 * next/image for a real screenshot, with a last-resort switch to the committed
 * schematic fallback when the optimizer cannot deliver the file.
 */
export function SafeImage({
  image,
  priority = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <Image
      src={failed ? image.fallbackSrc : image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className="media-img"
      onError={() => setFailed(true)}
    />
  );
}
