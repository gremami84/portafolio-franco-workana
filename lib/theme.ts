export type ColorMode = "light" | "dark";
export type AccentTheme = "emerald" | "amber" | "graphite";

export const MODE_STORAGE_KEY = "fm-mode";
export const ACCENT_STORAGE_KEY = "fm-accent";

export const accentOptions = [
  { id: "emerald", label: "Esmeralda" },
  { id: "amber", label: "Ámbar" },
  { id: "graphite", label: "Grafito" },
] as const satisfies readonly { id: AccentTheme; label: string }[];

export const themeColor = {
  light: "#F4F1EA",
  dark: "#0D100D",
} as const;

/**
 * Runs before paint so the stored/system theme never flashes a light page.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement;var m=localStorage.getItem("${MODE_STORAGE_KEY}");var a=localStorage.getItem("${ACCENT_STORAGE_KEY}");var mode=(m==="dark"||m==="light")?m:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var accent=(a==="emerald"||a==="amber"||a==="graphite")?a:"emerald";d.dataset.mode=mode;d.dataset.accent=accent;d.style.colorScheme=mode;var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute("content",mode==="dark"?"${themeColor.dark}":"${themeColor.light}");}}catch(e){}})();`;
