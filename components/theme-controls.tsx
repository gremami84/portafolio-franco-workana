"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";
import {
  ACCENT_STORAGE_KEY,
  MODE_STORAGE_KEY,
  accentOptions,
  themeColor,
  type AccentTheme,
  type ColorMode,
} from "@/lib/theme";

interface ThemeState {
  mode: ColorMode;
  accent: AccentTheme;
}

const defaultState: ThemeState = { mode: "light", accent: "emerald" };

function readStored(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function persist(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Storage can be unavailable in private contexts; the UI still works for this visit. */
  }
}

function isAccent(value: string | undefined | null): value is AccentTheme {
  return value === "emerald" || value === "amber" || value === "graphite";
}

function readState(): ThemeState {
  const root = document.documentElement;
  const accent = root.dataset.accent;

  return {
    mode: root.dataset.mode === "dark" ? "dark" : "light",
    accent: isAccent(accent) ? accent : defaultState.accent,
  };
}

function applyTheme(
  mode: ColorMode,
  accent: AccentTheme,
  options: { persistMode?: boolean; persistAccent?: boolean } = {},
) {
  const root = document.documentElement;
  root.dataset.mode = mode;
  root.dataset.accent = accent;
  root.style.colorScheme = mode;

  if (options.persistMode) persist(MODE_STORAGE_KEY, mode);
  if (options.persistAccent) persist(ACCENT_STORAGE_KEY, accent);

  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", mode === "dark" ? themeColor.dark : themeColor.light);
  });

  window.dispatchEvent(new Event("fm:theme-change"));
}

export function ThemeControls({
  lang,
  variant = "header",
}: {
  lang: Lang;
  variant?: "header" | "menu";
}) {
  const t = getDictionary(lang);
  const [state, setState] = useState<ThemeState>(defaultState);

  useEffect(() => {
    const sync = () => setState(readState());
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    sync();
    window.addEventListener("fm:theme-change", sync);

    const onSystemChange = (event: MediaQueryListEvent) => {
      if (readStored(MODE_STORAGE_KEY)) return;
      const current = readState();
      applyTheme(event.matches ? "dark" : "light", current.accent);
    };

    media.addEventListener("change", onSystemChange);

    return () => {
      window.removeEventListener("fm:theme-change", sync);
      media.removeEventListener("change", onSystemChange);
    };
  }, []);

  const toggleMode = () => {
    const current = readState();
    applyTheme(current.mode === "dark" ? "light" : "dark", current.accent, {
      persistMode: true,
    });
  };

  const chooseAccent = (accent: AccentTheme) => {
    const current = readState();
    applyTheme(current.mode, accent, { persistAccent: true });
  };

  return (
    <div className={`theme-controls theme-controls--${variant}`}>
      {variant === "menu" ? (
        <span className="theme-controls-title">{t.theme.appearance}</span>
      ) : null}

      <button
        type="button"
        className="mode-switch"
        role="switch"
        aria-checked={state.mode === "dark"}
        aria-label={t.theme.modeLabel}
        title={t.theme.modeTitle}
        onClick={toggleMode}
      >
        <span className="mode-track" aria-hidden="true">
          <Sun className="mode-icon mode-icon--sun" size={12} strokeWidth={1.8} />
          <Moon className="mode-icon mode-icon--moon" size={12} strokeWidth={1.8} />
          <span className="mode-knob" />
        </span>
      </button>

      <div className="accent-picker" role="group" aria-label={t.theme.accentGroup}>
        {accentOptions.map((id) => {
          const accent = t.theme.accents[id];

          return (
            <button
              key={id}
              type="button"
              className="accent-option"
              data-accent-option={id}
              aria-label={accent.aria}
              aria-pressed={state.accent === id}
              title={accent.label}
              onClick={() => chooseAccent(id)}
            >
              <span className="accent-dot" aria-hidden="true" />
              <span className="accent-option-label">{accent.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
