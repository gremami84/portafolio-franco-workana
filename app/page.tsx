import { Capabilities } from "@/components/capabilities";
import { FeaturedDemo } from "@/components/featured-demo";
import { Hero } from "@/components/hero";
import { MediaController } from "@/components/media-controller";
import { Methodology } from "@/components/methodology";
import { Portfolio } from "@/components/portfolio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { markImages } from "@/lib/media";
import { featuredDemo, projects, type MediaEntry } from "@/lib/projects";

export default function Home() {
  const demo = { ...featuredDemo, images: markImages(featuredDemo.images) };
  const portfolio = projects.map((project) => ({
    ...project,
    images: markImages(project.images),
  }));

  const mediaEntries: Record<string, MediaEntry> = {
    "demo-paula": {
      items: demo.images,
      context: demo.title,
    },
    ...Object.fromEntries(
      portfolio.map((project) => [
        project.slug,
        {
          items: project.images,
          context: project.title,
        },
      ]),
    ),
  };

  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <FeaturedDemo demo={demo} />
        <Portfolio projects={portfolio} />
        <Capabilities />
        <Methodology />
      </main>
      <SiteFooter />
      <MediaController entries={mediaEntries} />
    </>
  );
}
