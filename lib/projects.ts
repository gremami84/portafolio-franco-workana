export type Category = "saas" | "web";
export type FilterValue = "all" | Category;

export interface FilterOption {
  value: FilterValue;
  label: string;
  count: number;
}

export interface ProjectImageAsset {
  src: string;
}

export interface ProjectRecord {
  slug: string;
  index: string;
  category: Category;
  url: string;
  images: ProjectImageAsset[];
}

export interface DemoRecord {
  key: string;
  url: string;
  catalogUrl: string;
  images: ProjectImageAsset[];
}

export interface ProjectImage extends ProjectImageAsset {
  available: boolean;
  fallbackSrc: string;
  alt: string;
  caption: string;
}

export interface LocalizedProject extends Omit<ProjectRecord, "images"> {
  categoryLabel: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  linkLabel: string;
  images: ProjectImage[];
}

export interface LocalizedDemo extends Omit<DemoRecord, "images"> {
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  images: ProjectImage[];
}

export type ProjectWithAvailability = LocalizedProject;
export type FeaturedWithAvailability = LocalizedDemo;
export type ImageWithAvailability = ProjectImage;

export interface MediaEntry {
  items: ProjectImage[];
  context: string;
}

export const demoRecord: DemoRecord = {
  key: "demo-paula",
  url: "https://paula-m-control-app.vercel.app/demo",
  catalogUrl: "https://paula-m-control-app.vercel.app/catalogo/couture-boutique",
  images: [
    { src: "/portfolio/clean/paula-catalogo.jpg" },
    { src: "/portfolio/clean/paula-ventas.jpg" },
    { src: "/portfolio/clean/paula-caja.jpg" },
  ],
};

export const projectRecords: ProjectRecord[] = [
  {
    slug: "gestion-gadu",
    index: "01",
    category: "saas",
    url: "https://gestiongadu.vercel.app",
    images: [
      { src: "/portfolio/clean/gadu-dashboard.jpg" },
      { src: "/portfolio/clean/gadu-asistente.jpg" },
    ],
  },
  {
    slug: "gadu-sorteos",
    index: "02",
    category: "saas",
    url: "https://gadu-sorteo-doci.vercel.app",
    images: [
      { src: "/portfolio/clean/sorteos-home.jpg" },
      { src: "/portfolio/clean/sorteos-demo.jpg" },
    ],
  },
  {
    slug: "gremami-p2p",
    index: "03",
    category: "saas",
    url: "https://gremami.vercel.app",
    images: [{ src: "/portfolio/clean/gremami-roles.jpg" }],
  },
  {
    slug: "elima-hub",
    index: "04",
    category: "saas",
    url: "https://eli-agenda-nails.vercel.app",
    images: [{ src: "/portfolio/clean/elima-agenda.jpg" }],
  },
  {
    slug: "barone",
    index: "05",
    category: "web",
    url: "https://baroneabogados.com",
    images: [{ src: "/portfolio/clean/barone-web.jpg" }],
  },
  {
    slug: "lagroto",
    index: "06",
    category: "web",
    url: "https://estudiolagroto.com.ar",
    images: [{ src: "/portfolio/clean/lagroto-web.jpg" }],
  },
];
