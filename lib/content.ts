import { getDictionary, type Lang, type ProjectImageCopy } from "./i18n";
import { withAvailability } from "./media";
import {
  demoRecord,
  projectRecords,
  type FeaturedWithAvailability,
  type MediaEntry,
  type ProjectImage,
  type ProjectImageAsset,
  type ProjectWithAvailability,
} from "./projects";

function buildImages(
  assets: ProjectImageAsset[],
  copies: ProjectImageCopy[],
  owner: string,
): ProjectImage[] {
  if (assets.length !== copies.length) {
    throw new Error(`Image copy mismatch for ${owner}: ${assets.length} assets, ${copies.length} copies.`);
  }

  return assets.map((asset, index) => ({
    ...asset,
    ...withAvailability(asset),
    ...copies[index],
  }));
}

export function getLocalizedProjects(lang: Lang): ProjectWithAvailability[] {
  const t = getDictionary(lang);

  return projectRecords.map((record) => {
    const copy = t.projects[record.slug];

    if (!copy) {
      throw new Error(`Missing ${lang} copy for project ${record.slug}.`);
    }

    return {
      ...record,
      categoryLabel: t.portfolio.filters[record.category],
      title: copy.title,
      shortTitle: copy.shortTitle,
      description: copy.description,
      tags: copy.tags,
      linkLabel: copy.linkLabel,
      images: buildImages(record.images, copy.images, record.slug),
    };
  });
}

export function getLocalizedDemo(lang: Lang): FeaturedWithAvailability {
  const t = getDictionary(lang);

  return {
    ...demoRecord,
    badge: t.demoSection.badge,
    title: t.demoSection.title,
    shortTitle: "Paula M Control",
    description: t.demoSection.description,
    tags: t.demoSection.tags,
    images: buildImages(demoRecord.images, t.demoSection.images, demoRecord.key),
  };
}

export function getFilterOptions(lang: Lang, projects: ProjectWithAvailability[]) {
  const labels = getDictionary(lang).portfolio.filters;

  return [
    { value: "all" as const, label: labels.all, count: projects.length },
    {
      value: "saas" as const,
      label: labels.saas,
      count: projects.filter((project) => project.category === "saas").length,
    },
    {
      value: "web" as const,
      label: labels.web,
      count: projects.filter((project) => project.category === "web").length,
    },
  ];
}

export function getMediaEntries(
  projects: ProjectWithAvailability[],
  demo: FeaturedWithAvailability,
): Record<string, MediaEntry> {
  return {
    [demo.key]: {
      items: demo.images,
      context: demo.title,
    },
    ...Object.fromEntries(
      projects.map((project) => [
        project.slug,
        {
          items: project.images,
          context: project.title,
        },
      ]),
    ),
  };
}
