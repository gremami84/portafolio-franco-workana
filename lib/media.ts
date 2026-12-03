import fs from "node:fs";
import path from "node:path";
import type { ProjectImageAsset } from "./projects";

export interface AssetAvailability {
  available: boolean;
  fallbackSrc: string;
}

/**
 * Resolves a public asset path at build time so the UI can render a designed
 * fallback instead of a broken <img>. Run without cache: assets can be added
 * between builds.
 */
export function withAvailability(asset: ProjectImageAsset): AssetAvailability {
  const relative = asset.src.replace(/^\/+/, "");
  const absolute = path.join(process.cwd(), "public", relative);
  const extension = path.extname(relative);
  const base = path.basename(relative, extension);
  const fallbackSrc = `/portfolio/fallbacks/${base}.png`;
  let available = false;

  try {
    available = fs.statSync(absolute).isFile();
  } catch {
    available = false;
  }

  return { available, fallbackSrc };
}
