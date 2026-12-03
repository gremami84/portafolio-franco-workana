import type { Metadata } from "next";
import { getDictionary, type Lang } from "./i18n";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portafolio-franco-omega.vercel.app";

export function buildMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  const path = lang === "es" ? "/" : "/en";
  const ogImage = lang === "es" ? "/og.png" : "/og-en.png";

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: t.meta.siteName,
    authors: [{ name: "Franco Maldonado" }],
    creator: "Franco Maldonado",
    keywords: t.meta.keywords,
    alternates: {
      canonical: path,
      languages: {
        es: "/",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_AR" : "en_US",
      siteName: t.meta.siteName,
      title: t.meta.title,
      description: t.meta.description,
      url: path,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: t.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
