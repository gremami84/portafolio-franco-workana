"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";
import type { ImageWithAvailability } from "@/lib/projects";

interface LightboxProps {
  items: ImageWithAvailability[];
  initialIndex: number;
  context: string;
  lang: Lang;
  onClose: () => void;
}

function LightboxVisual({ image }: { image: ImageWithAvailability }) {
  const [failed, setFailed] = useState(false);
  const src = image.available && !failed ? image.src : image.fallbackSrc;

  return (
    <Image
      key={src}
      src={src}
      alt={image.alt}
      fill
      sizes="(min-width: 1200px) 1080px, 100vw"
      className="lightbox-img"
      priority
      loading="eager"
      onError={() => setFailed(true)}
    />
  );
}

export function Lightbox({ items, initialIndex, context, lang, onClose }: LightboxProps) {
  const t = getDictionary(lang);
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  onCloseRef.current = onClose;

  const image = items[index];

  const goTo = (next: number) => {
    const total = items.length;
    setIndex(((next % total) + total) % total);
  };

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "ArrowRight" && items.length > 1) {
        event.preventDefault();
        setIndex((current) => (current + 1) % items.length);
        return;
      }

      if (event.key === "ArrowLeft" && items.length > 1) {
        event.preventDefault();
        setIndex((current) => (current - 1 + items.length) % items.length);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      opener?.focus();
    };
  }, [items.length]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 639px)").matches) return;
    const stage = stageRef.current;
    if (!stage) return;

    const frame = window.requestAnimationFrame(() => {
      stage.scrollLeft = Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2);
      stage.scrollTop = 0;
    });

    return () => window.cancelAnimationFrame(frame);
  }, [index]);

  if (!image) return null;

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox-top">
        <div className="lightbox-heading">
          <span className="lightbox-kicker">{t.lightbox.kicker}</span>
          <p id={titleId} className="lightbox-context">
            {context}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          className="lightbox-close"
          aria-label={t.lightbox.close}
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={stageRef}
        className="lightbox-stage"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="lightbox-media" key={image.src}>
          <LightboxVisual image={image} />
        </div>
      </div>

      <div className="lightbox-foot">
        {items.length > 1 ? (
          <button
            type="button"
            className="lightbox-nav"
            aria-label={t.lightbox.previous}
            onClick={() => goTo(index - 1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
        ) : (
          <span className="lightbox-nav-spacer" />
        )}

        <div className="lightbox-caption">
          <span className="lightbox-caption-text">{image.caption}</span>
          <span className="lightbox-counter" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <span className="lightbox-hint">{t.lightbox.hint}</span>
        </div>

        {items.length > 1 ? (
          <button
            type="button"
            className="lightbox-nav"
            aria-label={t.lightbox.next}
            onClick={() => goTo(index + 1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        ) : (
          <span className="lightbox-nav-spacer" />
        )}
      </div>
    </div>
  );
}
