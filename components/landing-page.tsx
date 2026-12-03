import { Capabilities } from "@/components/capabilities";
import { FeaturedDemo } from "@/components/featured-demo";
import { Hero } from "@/components/hero";
import { MediaController } from "@/components/media-controller";
import { Methodology } from "@/components/methodology";
import { Portfolio } from "@/components/portfolio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  getFilterOptions,
  getLocalizedDemo,
  getLocalizedProjects,
  getMediaEntries,
} from "@/lib/content";
import { getDictionary, type Lang } from "@/lib/i18n";

export function LandingPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const projects = getLocalizedProjects(lang);
  const demo = getLocalizedDemo(lang);
  const filterOptions = getFilterOptions(lang, projects);
  const mediaEntries = getMediaEntries(projects, demo);

  return (
    <>
      <a className="skip-link" href="#contenido">
        {t.skipLink}
      </a>
      <SiteHeader lang={lang} />
      <main id="contenido">
        <Hero lang={lang} />
        <FeaturedDemo demo={demo} lang={lang} />
        <Portfolio projects={projects} filterOptions={filterOptions} lang={lang} />
        <Capabilities lang={lang} />
        <Methodology lang={lang} />
      </main>
      <SiteFooter lang={lang} />
      <MediaController entries={mediaEntries} lang={lang} />
    </>
  );
}
