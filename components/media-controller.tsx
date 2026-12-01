"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { MediaEntry } from "@/lib/projects";

const Lightbox = dynamic(
  () => import("@/components/lightbox").then((module) => module.Lightbox),
  {
    ssr: false,
    loading: () => (
      <div className="lightbox-loading" role="status">
        <span>Abriendo captura…</span>
      </div>
    ),
  },
);

interface Selection {
  key: string;
  index: number;
}

/**
 * Single interaction island for every capture on the page. Media frames are
 * server-rendered; their buttons are connected through event delegation here,
 * so tapping one opens the shared lightbox without hydrating each card.
 */
export function MediaController({ entries }: { entries: Record<string, MediaEntry> }) {
  const [selection, setSelection] = useState<Selection | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>("[data-media-project]");
      if (!trigger) return;

      const key = trigger.dataset.mediaProject;
      const index = Number(trigger.dataset.mediaIndex ?? "0");
      if (!key || !entries[key]) return;

      setSelection({ key, index });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [entries]);

  if (!selection) return null;

  const entry = entries[selection.key];
  if (!entry) return null;

  return (
    <Lightbox
      items={entry.items}
      initialIndex={selection.index}
      context={entry.context}
      onClose={() => setSelection(null)}
    />
  );
}
