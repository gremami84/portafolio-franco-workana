import type { ReactNode } from "react";
import { Maximize2 } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";

interface MediaFrameProps {
  projectKey: string;
  index: number;
  caption: string;
  title: string;
  lang: Lang;
  children: ReactNode;
}

/**
 * Server-rendered media frame. The overlay button carries data attributes and
 * is wired by the single MediaController client island.
 */
export function MediaFrame({
  projectKey,
  index,
  caption,
  title,
  lang,
  children,
}: MediaFrameProps) {
  const t = getDictionary(lang);

  return (
    <div className="media-frame">
      {children}
      <button
        type="button"
        className="media-hit"
        data-media-project={projectKey}
        data-media-index={index}
        aria-label={`${t.media.expand} ${caption} ${t.media.from} ${title}`}
      />
      <span className="media-zoom" aria-hidden="true">
        <Maximize2 size={12} />
        {t.media.expand}
      </span>
    </div>
  );
}
