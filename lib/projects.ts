export type Category = "saas" | "web";

export type FilterValue = "all" | Category;

export type MockupVariant =
  | "catalog"
  | "metrics"
  | "cash"
  | "assistant"
  | "raffle"
  | "network"
  | "calendar"
  | "editorial"
  | "operations"
  | "verification"
  | "editorial-alt";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  variant: MockupVariant;
}

export interface ImageWithAvailability extends ProjectImage {
  available: boolean;
  fallbackSrc: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Category;
  categoryLabel: string;
  description: string;
  tags: string[];
  images: ProjectImage[];
  url: string;
  linkLabel: string;
}

export interface FeaturedDemo {
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  url: string;
  catalog: {
    eyebrow: string;
    label: string;
    url: string;
    note: string;
  };
  images: ProjectImage[];
}

export type ProjectWithAvailability = Omit<Project, "images"> & {
  images: ImageWithAvailability[];
};

export type FeaturedWithAvailability = Omit<FeaturedDemo, "images"> & {
  images: ImageWithAvailability[];
};

export interface MediaEntry {
  items: ImageWithAvailability[];
  context: string;
}

export const filterOptions: { value: FilterValue; label: string; count: number }[] = [
  { value: "all", label: "Todos", count: 6 },
  { value: "saas", label: "SaaS & Sistemas", count: 4 },
  { value: "web", label: "WordPress & Web", count: 2 },
];

export const featuredDemo: FeaturedDemo = {
  badge: "DEMO INTERACTIVA · ACCESO SIN REGISTRO",
  title: "Paula M Control — SaaS de Ventas, Caja y Catálogo Vivo",
  shortTitle: "Paula M Control",
  description:
    "Explorá un sistema comercial completo funcionando en modo lectura con datos simulados. Alterná entre la vista de cliente (catálogo inteligente con búsqueda por campaña y armado de pedido) y el panel de gestión (ventas del día, ticket promedio y arqueo de caja).",
  tags: ["Next.js", "Supabase", "PWA", "Catálogo Vivo", "Control de Caja"],
  url: "https://paula-m-control-app.vercel.app/demo",
  catalog: {
    eyebrow: "Catálogo público",
    label: "Ver catálogo de Couture Boutique",
    url: "https://paula-m-control-app.vercel.app/catalogo/couture-boutique",
    note: "Productos reales. La disponibilidad puede variar según la red o la base de datos externa.",
  },
  images: [
    {
      src: "/portfolio/clean/paula-catalogo.jpg",
      alt: "Vista de catálogo vivo con buscador por campaña y filtros de la demo Paula M Control.",
      caption: "Catálogo vivo y filtros",
      variant: "catalog",
    },
    {
      src: "/portfolio/clean/paula-ventas.jpg",
      alt: "Panel de ventas con métricas del día de la demo Paula M Control.",
      caption: "Panel de ventas y métricas",
      variant: "metrics",
    },
    {
      src: "/portfolio/clean/paula-caja.jpg",
      alt: "Pantalla de arqueo y cierre de caja de la demo Paula M Control.",
      caption: "Arqueo y cierre de caja",
      variant: "cash",
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "gestion-gadu",
    index: "01",
    title: "Gestión GADU — SaaS Multi-Empresa de Gestión Operativa",
    shortTitle: "Gestión GADU",
    category: "saas",
    categoryLabel: "SaaS & Sistemas",
    description:
      "Plataforma web progresiva (PWA) multiusuario con autenticación segura, dashboard con métricas, control de jornadas y personal, contabilidad de obra, respaldos y asistente virtual guiado en pantalla.",
    tags: ["PWA", "Multi-Tenant", "SuperAdmin", "Asistente IA", "Supabase"],
    images: [
      {
        src: "/portfolio/clean/gadu-dashboard.jpg",
        alt: "Dashboard con métricas de Gestión GADU.",
        caption: "Dashboard operativo",
        variant: "operations",
      },
      {
        src: "/portfolio/clean/gadu-asistente.jpg",
        alt: "Asistente virtual guiado en pantalla de Gestión GADU.",
        caption: "Asistente guiado",
        variant: "assistant",
      },
    ],
    url: "https://gestiongadu.vercel.app",
    linkLabel: "Ver plataforma",
  },
  {
    slug: "gadu-sorteos",
    index: "02",
    title: "Gadu Sorteos — Plataforma SaaS Multi-Organizador Verificable",
    shortTitle: "Gadu Sorteos",
    category: "saas",
    categoryLabel: "SaaS & Sistemas",
    description:
      "Sistema multi-organizador para gestión de rifas y sorteos online con soporte multi-idioma (ES/EN/PT), verificación criptográfica de resultados mediante hash SHA-256 y validación de comprobantes.",
    tags: ["Next.js", "TypeScript", "SHA-256", "Multi-Idioma", "Pagos"],
    images: [
      {
        src: "/portfolio/clean/sorteos-home.jpg",
        alt: "Portada de Gadu Sorteos con sorteos activos.",
        caption: "Portada multi-idioma",
        variant: "raffle",
      },
      {
        src: "/portfolio/clean/sorteos-demo.jpg",
        alt: "Pantalla de sorteo verificable con hash SHA-256 de Gadu Sorteos.",
        caption: "Sorteo verificable",
        variant: "verification",
      },
    ],
    url: "https://gadu-sorteo-doci.vercel.app",
    linkLabel: "Ver plataforma",
  },
  {
    slug: "gremami-p2p",
    index: "03",
    title: "Gremami P2P — Plataforma Logística por Roles",
    shortTitle: "Gremami P2P",
    category: "saas",
    categoryLabel: "SaaS & Sistemas",
    description:
      "Aplicación web de logística peer-to-peer con cambio dinámico de interfaz según perfil de usuario (Cliente para solicitar / Cadete para operar), tarifas sugeridas y red de nodos activos por zona.",
    tags: ["Roles Dinámicos", "Logística P2P", "Mobile-First", "Supabase"],
    images: [
      {
        src: "/portfolio/clean/gremami-roles.jpg",
        alt: "Interfaz de Gremami P2P con cambio de rol entre cliente y cadete.",
        caption: "Interfaz por rol",
        variant: "network",
      },
    ],
    url: "https://gremami.vercel.app",
    linkLabel: "Ver plataforma",
  },
  {
    slug: "elima-hub",
    index: "04",
    title: "ELIMA HUB — PWA de Agenda y Gestión de Turnos",
    shortTitle: "ELIMA HUB",
    category: "saas",
    categoryLabel: "SaaS & Sistemas",
    description:
      "Aplicación web progresiva para administración de citas y calendario profesional con vistas por día, semana y mes, listado de reservas y gestión de clientes.",
    tags: ["PWA", "Agenda", "Turnos Online", "UI Dark"],
    images: [
      {
        src: "/portfolio/clean/elima-agenda.jpg",
        alt: "Agenda semanal de ELIMA HUB con turnos y listado de reservas.",
        caption: "Agenda semanal",
        variant: "calendar",
      },
    ],
    url: "https://eli-agenda-nails.vercel.app",
    linkLabel: "Ver plataforma",
  },
  {
    slug: "barone",
    index: "05",
    title: "Estudio Jurídico Barone & Asociados — Web Corporativa",
    shortTitle: "Barone & Asociados",
    category: "web",
    categoryLabel: "WordPress & Web",
    description:
      "Diseño y desarrollo integral en WordPress para estudio jurídico. Identidad visual sobria, arquitectura mobile-first, configuración de dominio, certificado SSL y optimización de velocidad.",
    tags: ["WordPress", "Diseño Web", "SEO Técnico", "SSL"],
    images: [
      {
        src: "/portfolio/clean/barone-web.jpg",
        alt: "Sitio corporativo del Estudio Jurídico Barone & Asociados.",
        caption: "Sitio corporativo",
        variant: "editorial",
      },
    ],
    url: "https://baroneabogados.com",
    linkLabel: "Visitar sitio en vivo",
  },
  {
    slug: "lagroto",
    index: "06",
    title: "Estudio Jurídico Dr. Leonardo A. Lagroto — Web Corporativa",
    shortTitle: "Dr. Leonardo A. Lagroto",
    category: "web",
    categoryLabel: "WordPress & Web",
    description:
      "Sitio web institucional orientado a conversión móvil para estudio jurídico especializado, con estructura clara de servicios, tiempos de carga optimizados y diseño responsivo.",
    tags: ["WordPress", "Responsive", "Alta Conversión"],
    images: [
      {
        src: "/portfolio/clean/lagroto-web.jpg",
        alt: "Sitio institucional del Estudio Jurídico Dr. Leonardo A. Lagroto.",
        caption: "Sitio institucional",
        variant: "editorial-alt",
      },
    ],
    url: "https://estudiolagroto.com.ar",
    linkLabel: "Visitar sitio en vivo",
  },
];

export const capabilities = [
  {
    icon: "layers",
    index: "01",
    title: "Arquitectura SaaS & SuperAdmin",
    description: "Roles, permisos, bases de datos relacionales y paneles con métricas.",
  },
  {
    icon: "smartphone",
    index: "02",
    title: "PWAs Instalables",
    description: "Aplicaciones web rápidas instalables en Android, iOS y escritorio.",
  },
  {
    icon: "shopping-bag",
    index: "03",
    title: "WordPress & WooCommerce",
    description:
      "Sitios corporativos y tiendas online autoadministrables con pasarelas de pago.",
  },
  {
    icon: "workflow",
    index: "04",
    title: "Integraciones & IA",
    description: "Flujos asistidos por IA, webhooks, automatizaciones y APIs de cobro.",
  },
] as const;

export const methodology = [
  {
    index: "01",
    title: "Definición de Alcance",
    timing: "(24 hs)",
    description: "Mapeo de funcionalidades, roles y hitos de entrega.",
  },
  {
    index: "02",
    title: "Prototipo Navegable",
    timing: "(72 hs)",
    description: "Primer entorno funcional online para validar flujos reales.",
  },
  {
    index: "03",
    title: "Despliegue y Entrega",
    timing: null,
    description: "Pruebas en dispositivos móviles, optimización y puesta en producción.",
  },
] as const;

export const heroMetrics = [
  { value: "72 hs", label: "Primer prototipo funcional" },
  { value: "Multi-Rol", label: "Arquitecturas SaaS & SuperAdmin" },
  { value: "100%", label: "Despliegue en producción" },
] as const;

export function projectCategories(filter: FilterValue): Project[] {
  return filter === "all" ? projects : projects.filter((project) => project.category === filter);
}
