"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import type { MediaEntry } from "@/lib/projects";

function LightboxLoading({ label }: { label: string }) {
  return (
    <div className="lightbox-loading" role="status">
      <span>{label}</span>
    </div>
  );
}

const lightboxes = {
  es: dynamic(() => import("@/components/lightbox").then((module) => module.Lightbox), {
    ssr: false,
    loading: () => <LightboxLoading label={dictionaries.es.lightbox.loading} />,
  }),
  en: dynamic(() => import("@/components/lightbox").then((module) => module.Lightbox), {
    ssr: false,
    loading: () => <LightboxLoading label={dictionaries.en.lightbox.loading} />,
  }),
} as const;

interface Selection {
  key: string;
  index: number;
}

/**
 * Single interaction island for every capture on the page. Media frames are
 * server-rendered; their buttons are connected through event delegation here,
 * so tapping one opens the shared lightbox without hydrating each card.
 */
export function MediaController({
  entries,
  lang,
}: {
  entries: Record<string, MediaEntry>;
  lang: Lang;
}) {
  const [selection, setSelection] = useState<Selection | null>(null);
  const Lightbox = lightboxes[lang];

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
      lang={lang}
      onClose={() => setSelection(null)}
    />
  );
}
