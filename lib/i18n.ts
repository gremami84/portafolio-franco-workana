import type { AccentTheme } from "./theme";
import type { Category } from "./projects";

export type Lang = "es" | "en";

export interface ProjectImageCopy {
  alt: string;
  caption: string;
}

export interface ProjectCopy {
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  linkLabel: string;
  images: ProjectImageCopy[];
}

export interface Dictionary {
  lang: Lang;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogAlt: string;
    siteName: string;
  };
  skipLink: string;
  nav: {
    brandName: string;
    brandBadge: string;
    homeAria: string;
    mainLabel: string;
    mobileLabel: string;
    menuTitle: string;
    menuOpen: string;
    menuClose: string;
    cta: string;
    menuNote: string;
    links: {
      demo: string;
      saas: string;
      wordpress: string;
      methodology: string;
    };
  };
  theme: {
    appearance: string;
    modeLabel: string;
    modeTitle: string;
    accentGroup: string;
    accents: Record<AccentTheme, { label: string; aria: string }>;
  };
  language: {
    selectorLabel: string;
    switchToEnglish: string;
    switchToSpanish: string;
    es: string;
    en: string;
    spanish: string;
    english: string;
  };
  hero: {
    eyebrow: string[];
    titleStart: string;
    titleAccent: string;
    lede: string;
    primaryCta: string;
    secondaryCta: string;
    rail: { index: string; year: string };
    fiche: {
      aria: string;
      title: string;
      status: string;
      rows: { label: string; value: string }[];
      foot: string;
    };
    metricsAria: string;
    metrics: { value: string; label: string }[];
  };
  demoSection: {
    kicker: string;
    note: string;
    badge: string;
    title: string;
    description: string;
    tags: string[];
    demoCta: string;
    otherPlatforms: string;
    galleryAria: string;
    catalog: {
      eyebrow: string;
      label: string;
      note: string;
    };
    images: ProjectImageCopy[];
  };
  portfolio: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    note: string;
    filters: Record<"all" | Category, string>;
    filterAria: string;
    countLabel: string;
    showingOne: string;
    showingMany: string;
    empty: string;
    gridAria: string;
    technologiesAria: string;
    newTab: string;
  };
  projects: Record<string, ProjectCopy>;
  capabilities: {
    kicker: string;
    title: string;
    note: string;
    stack: string;
    items: { title: string; description: string }[];
  };
  methodology: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    note: string;
    steps: { title: string; timing: string | null; description: string }[];
    statement: string;
    link: string;
  };
  media: {
    expand: string;
    from: string;
    demoGroupAria: string;
    openLightbox: string;
  };
  lightbox: {
    kicker: string;
    close: string;
    previous: string;
    next: string;
    hint: string;
    loading: string;
  };
  footer: {
    role: string;
    copyright: string;
  };
}

const es: Dictionary = {
  lang: "es",
  meta: {
    title: "Franco Maldonado — Desarrollo Full-Stack, SaaS y WordPress",
    description:
      "Portafolio de Franco Maldonado: aplicaciones web, plataformas SaaS multiusuario y sitios WordPress listos para producir. Demo interactiva sin registro.",
    keywords: [
      "Franco Maldonado",
      "desarrollador full-stack",
      "plataformas SaaS",
      "PWA",
      "Next.js",
      "Supabase",
      "WordPress",
      "WooCommerce",
      "portafolio",
    ],
    ogAlt: "Franco Maldonado — Aplicaciones web, plataformas SaaS y sitios WordPress.",
    siteName: "Franco Maldonado · Portafolio",
  },
  skipLink: "Saltar al contenido",
  nav: {
    brandName: "Franco Maldonado",
    brandBadge: "Full-Stack & SaaS",
    homeAria: "— ir al inicio",
    mainLabel: "Navegación principal",
    mobileLabel: "Navegación móvil",
    menuTitle: "Navegación del portafolio",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    cta: "Ver Demo Interactiva",
    menuNote: "Portafolio de desarrollo web & SaaS · 2026",
    links: {
      demo: "Demo en Vivo",
      saas: "Sistemas SaaS",
      wordpress: "WordPress",
      methodology: "Metodología",
    },
  },
  theme: {
    appearance: "Apariencia",
    modeLabel: "Modo noche",
    modeTitle: "Cambiar entre modo día y modo noche",
    accentGroup: "Tema de acento",
    accents: {
      emerald: { label: "Esmeralda", aria: "Tema Esmeralda" },
      amber: { label: "Ámbar", aria: "Tema Ámbar" },
      graphite: { label: "Grafito", aria: "Tema Grafito" },
    },
  },
  language: {
    selectorLabel: "Selector de idioma",
    switchToEnglish: "Cambiar a inglés",
    switchToSpanish: "Cambiar a español",
    es: "ES",
    en: "EN",
    spanish: "Español",
    english: "Inglés",
  },
  hero: {
    eyebrow: ["Arquitectura SaaS", "PWAs", "WordPress & E-commerce"],
    titleStart: "Aplicaciones Web, Plataformas SaaS y Sitios WordPress",
    titleAccent: "listos para producir.",
    lede: "Diseño y desarrollo sistemas multiusuario con paneles SuperAdmin, roles y permisos, métricas en tiempo real e integraciones con IA y pasarelas de pago. Primer prototipo funcional navegable en 72\u00A0horas.",
    primaryCta: "Probar Demo Interactiva en Vivo",
    secondaryCta: "Explorar Proyectos",
    rail: { index: "01 / Perfil", year: "Portafolio 2026" },
    fiche: {
      aria: "Ficha de trabajo",
      title: "Ficha de trabajo",
      status: "En producción",
      rows: [
        { label: "Sistemas SaaS", value: "04" },
        { label: "WordPress & Web", value: "02" },
        { label: "Stack base", value: "Next.js" },
        { label: "Datos & Auth", value: "Supabase" },
      ],
      foot: "Despliegue en Vercel · TypeScript · WordPress",
    },
    metricsAria: "Métricas de trabajo",
    metrics: [
      { value: "72 hs", label: "Primer prototipo funcional" },
      { value: "Multi-Rol", label: "Arquitecturas SaaS & SuperAdmin" },
      { value: "100%", label: "Despliegue en producción" },
    ],
  },
  demoSection: {
    kicker: "02 / Demo destacada",
    note: "Sistema real · Datos simulados · Modo lectura",
    badge: "DEMO INTERACTIVA · ACCESO SIN REGISTRO",
    title: "Gadu Control — SaaS de Ventas, Caja y Catálogo Vivo",
    description:
      "Explorá un sistema comercial completo funcionando en modo lectura con datos simulados. Alterná entre la vista de cliente (catálogo inteligente con búsqueda por campaña y armado de pedido) y el panel de gestión (ventas del día, ticket promedio y arqueo de caja).",
    tags: ["Next.js", "Supabase", "PWA", "Catálogo Vivo", "Control de Caja"],
    demoCta: "Abrir Demo Interactiva",
    otherPlatforms: "Ver otras plataformas",
    galleryAria: "Capturas de la demo interactiva",
    catalog: {
      eyebrow: "Catálogo público",
      label: "Ver catálogo de Couture Boutique",
      note: "Productos reales. La disponibilidad puede variar según la red o la base de datos externa.",
    },
    images: [
      {
        alt: "Vista del catálogo de productos de la demo Gadu Control con buscador y filtros.",
        caption: "Catálogo y filtros",
      },
      {
        alt: "Listado de ventas a crédito de la demo Gadu Control con cuotas, saldos y estado de cobro.",
        caption: "Ventas a crédito",
      },
      {
        alt: "Pantalla de balance y ajustes de la demo Gadu Control con cobros, egresos y deudas.",
        caption: "Balance y ajustes",
      },
    ],
  },
  portfolio: {
    kicker: "03 / Portafolio",
    titleLine1: "Sistemas y sitios",
    titleLine2: "en producción.",
    note: "Plataformas SaaS y sitios WordPress desplegados. Filtrá por tipo de proyecto y ampliá cada captura.",
    filters: {
      all: "Todos",
      saas: "SaaS & Sistemas",
      web: "WordPress & Web",
    },
    filterAria: "Filtrar proyectos por categoría",
    countLabel: "proyectos",
    showingOne: "Mostrando 1 proyecto.",
    showingMany: "Mostrando {count} proyectos.",
    empty: "No hay proyectos en esta categoría.",
    gridAria: "Proyectos del portafolio",
    technologiesAria: "Tecnologías utilizadas",
    newTab: "se abre en una nueva pestaña",
  },
  projects: {
    "gestion-gadu": {
      title: "Gestión GADU — SaaS Multi-Empresa de Gestión Operativa",
      shortTitle: "Gestión GADU",
      description:
        "Plataforma web progresiva (PWA) multiusuario con autenticación segura, dashboard con métricas, control de jornadas y personal, contabilidad de obra, respaldos y asistente virtual guiado en pantalla.",
      tags: ["PWA", "Multi-Tenant", "SuperAdmin", "Asistente IA", "Supabase"],
      linkLabel: "Ver plataforma",
      images: [
        {
          alt: "Dashboard con métricas de Gestión GADU.",
          caption: "Dashboard operativo",
        },
        {
          alt: "Asistente virtual guiado en pantalla de Gestión GADU.",
          caption: "Asistente guiado",
        },
      ],
    },
    "gadu-sorteos": {
      title: "Gadu Sorteos — Plataforma SaaS Multi-Organizador Verificable",
      shortTitle: "Gadu Sorteos",
      description:
        "Sistema multi-organizador para gestión de rifas y sorteos online con soporte multi-idioma (ES/EN/PT), verificación criptográfica de resultados mediante hash SHA-256 y validación de comprobantes.",
      tags: ["Next.js", "TypeScript", "SHA-256", "Multi-Idioma", "Pagos"],
      linkLabel: "Ver plataforma",
      images: [
        {
          alt: "Portada de Gadu Sorteos con sorteos activos.",
          caption: "Portada multi-idioma",
        },
        {
          alt: "Pantalla de sorteo verificable con hash SHA-256 de Gadu Sorteos.",
          caption: "Sorteo verificable",
        },
      ],
    },
    "gremami-p2p": {
      title: "Gremami P2P — Plataforma Logística por Roles",
      shortTitle: "Gremami P2P",
      description:
        "Aplicación web de logística peer-to-peer con cambio dinámico de interfaz según perfil de usuario (Cliente para solicitar / Cadete para operar), tarifas sugeridas y red de nodos activos por zona.",
      tags: ["Roles Dinámicos", "Logística P2P", "Mobile-First", "Supabase"],
      linkLabel: "Ver plataforma",
      images: [
        {
          alt: "Interfaz de Gremami P2P con cambio de rol entre cliente y cadete.",
          caption: "Interfaz por rol",
        },
      ],
    },
    "elima-hub": {
      title: "Gadu Turnos — PWA de Agenda y Gestión de Turnos",
      shortTitle: "Gadu Turnos",
      description:
        "Aplicación web progresiva para administración de citas y calendario profesional con vistas por día, semana y mes, listado de reservas y gestión de clientes.",
      tags: ["PWA", "Agenda", "Turnos Online", "UI Dark"],
      linkLabel: "Ver plataforma",
      images: [
        {
          alt: "Pantalla de finanzas de Gadu Turnos con resumen de caja, gastos y deudas.",
          caption: "Finanzas: caja, gastos y deudas",
        },
      ],
    },
    barone: {
      title: "Estudio Jurídico Barone & Asociados — Web Corporativa",
      shortTitle: "Barone & Asociados",
      description:
        "Diseño y desarrollo integral en WordPress para estudio jurídico. Identidad visual sobria, arquitectura mobile-first, configuración de dominio, certificado SSL y optimización de velocidad.",
      tags: ["WordPress", "Diseño Web", "SEO Técnico", "SSL"],
      linkLabel: "Visitar sitio en vivo",
      images: [
        {
          alt: "Sitio corporativo del Estudio Jurídico Barone & Asociados.",
          caption: "Sitio corporativo",
        },
      ],
    },
    lagroto: {
      title: "Estudio Jurídico Dr. Leonardo A. Lagroto — Web Corporativa",
      shortTitle: "Dr. Leonardo A. Lagroto",
      description:
        "Sitio web institucional orientado a conversión móvil para estudio jurídico especializado, con estructura clara de servicios, tiempos de carga optimizados y diseño responsivo.",
      tags: ["WordPress", "Responsive", "Alta Conversión"],
      linkLabel: "Visitar sitio en vivo",
      images: [
        {
          alt: "Sitio institucional del Estudio Jurídico Dr. Leonardo A. Lagroto.",
          caption: "Sitio institucional",
        },
      ],
    },
  },
  capabilities: {
    kicker: "04 / Capacidades",
    title: "Del modelo de datos al despliegue.",
    note: "Cuatro frentes que se combinan según el alcance: producto, infraestructura y mantenimiento bajo el mismo criterio de entrega.",
    stack: "Next.js · TypeScript · Supabase · WordPress · WooCommerce",
    items: [
      {
        title: "Arquitectura SaaS & SuperAdmin",
        description: "Roles, permisos, bases de datos relacionales y paneles con métricas.",
      },
      {
        title: "PWAs Instalables",
        description: "Aplicaciones web rápidas instalables en Android, iOS y escritorio.",
      },
      {
        title: "WordPress & WooCommerce",
        description:
          "Sitios corporativos y tiendas online autoadministrables con pasarelas de pago.",
      },
      {
        title: "Integraciones & IA",
        description: "Flujos asistidos por IA, webhooks, automatizaciones y APIs de cobro.",
      },
    ],
  },
  methodology: {
    kicker: "05 / Metodología",
    titleLine1: "Un proceso corto",
    titleLine2: "y verificable.",
    note: "Del alcance a la puesta en producción en tres instancias, con entregables concretos en cada etapa.",
    steps: [
      {
        title: "Definición de Alcance",
        timing: "(24 hs)",
        description: "Mapeo de funcionalidades, roles y hitos de entrega.",
      },
      {
        title: "Prototipo Navegable",
        timing: "(72 hs)",
        description: "Primer entorno funcional online para validar flujos reales.",
      },
      {
        title: "Despliegue y Entrega",
        timing: null,
        description: "Pruebas en dispositivos móviles, optimización y puesta en producción.",
      },
    ],
    statement: "La mejor forma de evaluar un sistema es usarlo.",
    link: "Probar la demo interactiva",
  },
  media: {
    expand: "Ampliar",
    from: "de",
    demoGroupAria: "Capturas de la demo interactiva",
    openLightbox: "Ampliar captura",
  },
  lightbox: {
    kicker: "Captura ampliada",
    close: "Cerrar captura ampliada",
    previous: "Captura anterior",
    next: "Captura siguiente",
    hint: "Deslizá para recorrer",
    loading: "Abriendo captura…",
  },
  footer: {
    role: "Desarrollo Full-Stack · SaaS · WordPress",
    copyright: "© 2026 Franco Maldonado · Portafolio de Desarrollo Web & SaaS",
  },
};

const en: Dictionary = {
  lang: "en",
  meta: {
    title: "Franco Maldonado — Full-Stack, SaaS & WordPress Development",
    description:
      "Franco Maldonado's portfolio: web applications, multi-user SaaS platforms, and WordPress sites ready for production. Interactive demo, no sign-up required.",
    keywords: [
      "Franco Maldonado",
      "full-stack developer",
      "SaaS platforms",
      "PWA",
      "Next.js",
      "Supabase",
      "WordPress",
      "WooCommerce",
      "portfolio",
    ],
    ogAlt: "Franco Maldonado — Web applications, SaaS platforms, and WordPress sites.",
    siteName: "Franco Maldonado · Portfolio",
  },
  skipLink: "Skip to content",
  nav: {
    brandName: "Franco Maldonado",
    brandBadge: "Full-Stack & SaaS",
    homeAria: "— go to the top",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    menuTitle: "Portfolio navigation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    cta: "View Interactive Demo",
    menuNote: "Web & SaaS development portfolio · 2026",
    links: {
      demo: "Live Demo",
      saas: "SaaS Systems",
      wordpress: "WordPress",
      methodology: "Methodology",
    },
  },
  theme: {
    appearance: "Appearance",
    modeLabel: "Night mode",
    modeTitle: "Toggle light and dark mode",
    accentGroup: "Accent theme",
    accents: {
      emerald: { label: "Emerald", aria: "Emerald theme" },
      amber: { label: "Amber", aria: "Amber theme" },
      graphite: { label: "Graphite", aria: "Graphite theme" },
    },
  },
  language: {
    selectorLabel: "Language selector",
    switchToEnglish: "Switch to English",
    switchToSpanish: "Switch to Spanish",
    es: "ES",
    en: "EN",
    spanish: "Spanish",
    english: "English",
  },
  hero: {
    eyebrow: ["SaaS Architecture", "PWAs", "WordPress & E-commerce"],
    titleStart: "Web Applications, SaaS Platforms and WordPress Sites",
    titleAccent: "ready to ship.",
    lede: "I design and build multi-user systems with SuperAdmin panels, roles and permissions, real-time metrics, and AI and payment gateway integrations. A navigable, functional prototype in 72\u00A0hours.",
    primaryCta: "Try the Live Interactive Demo",
    secondaryCta: "Explore Projects",
    rail: { index: "01 / Profile", year: "Portfolio 2026" },
    fiche: {
      aria: "Work overview",
      title: "Work overview",
      status: "In production",
      rows: [
        { label: "SaaS systems", value: "04" },
        { label: "WordPress & Web", value: "02" },
        { label: "Core stack", value: "Next.js" },
        { label: "Data & Auth", value: "Supabase" },
      ],
      foot: "Deployed on Vercel · TypeScript · WordPress",
    },
    metricsAria: "Work metrics",
    metrics: [
      { value: "72 hrs", label: "First functional prototype" },
      { value: "Multi-role", label: "SaaS & SuperAdmin architectures" },
      { value: "100%", label: "Production deployment" },
    ],
  },
  demoSection: {
    kicker: "02 / Featured demo",
    note: "Live system · Simulated data · Read-only mode",
    badge: "INTERACTIVE DEMO · NO SIGN-UP REQUIRED",
    title: "Gadu Control — Sales, Cash and Live Catalog SaaS",
    description:
      "Explore a complete commercial system running in read-only mode with simulated data. Switch between the customer view (an intelligent catalog with campaign search and order building) and the management panel (daily sales, average ticket, and cash reconciliation).",
    tags: ["Next.js", "Supabase", "PWA", "Live Catalog", "Cash Control"],
    demoCta: "Open Interactive Demo",
    otherPlatforms: "Explore other platforms",
    galleryAria: "Interactive demo screenshots",
    catalog: {
      eyebrow: "Public catalog",
      label: "View the Couture Boutique catalog",
      note: "Real products. Availability may vary depending on the network or external database.",
    },
    images: [
      {
        alt: "Catalog view from the Gadu Control demo with a product grid, search and filters.",
        caption: "Catalog and filters",
      },
      {
        alt: "Credit sales list from the Gadu Control demo with installments, balances and collection status.",
        caption: "Credit sales",
      },
      {
        alt: "Balance and adjustments screen from the Gadu Control demo with collections, expenses and debts.",
        caption: "Balance and adjustments",
      },
    ],
  },
  portfolio: {
    kicker: "03 / Portfolio",
    titleLine1: "Systems and sites",
    titleLine2: "in production.",
    note: "Deployed SaaS platforms and WordPress sites. Filter by project type and expand each capture.",
    filters: {
      all: "All",
      saas: "SaaS & Systems",
      web: "WordPress & Web",
    },
    filterAria: "Filter projects by category",
    countLabel: "projects",
    showingOne: "Showing 1 project.",
    showingMany: "Showing {count} projects.",
    empty: "No projects in this category.",
    gridAria: "Portfolio projects",
    technologiesAria: "Technologies used",
    newTab: "opens in a new tab",
  },
  projects: {
    "gestion-gadu": {
      title: "Gestión GADU — Multi-Company SaaS for Operations Management",
      shortTitle: "Gestión GADU",
      description:
        "A progressive web app (PWA) for multi-user operations with secure authentication, a metrics dashboard, shift and staff control, construction accounting, backups, and a guided on-screen virtual assistant.",
      tags: ["PWA", "Multi-Tenant", "SuperAdmin", "AI Assistant", "Supabase"],
      linkLabel: "View platform",
      images: [
        {
          alt: "Operations dashboard with metrics from Gestión GADU.",
          caption: "Operations dashboard",
        },
        {
          alt: "Guided virtual assistant on the Gestión GADU screen.",
          caption: "Guided assistant",
        },
      ],
    },
    "gadu-sorteos": {
      title: "Gadu Sorteos — Verifiable Multi-Organizer SaaS Platform",
      shortTitle: "Gadu Sorteos",
      description:
        "A multi-organizer system for managing online raffles and draws, with multilingual support (ES/EN/PT), cryptographic verification of results via SHA-256 hash, and receipt validation.",
      tags: ["Next.js", "TypeScript", "SHA-256", "Multi-language", "Payments"],
      linkLabel: "View platform",
      images: [
        {
          alt: "Gadu Sorteos home page with active raffles.",
          caption: "Multi-language home",
        },
        {
          alt: "Verifiable draw screen with SHA-256 hash from Gadu Sorteos.",
          caption: "Verifiable draw",
        },
      ],
    },
    "gremami-p2p": {
      title: "Gremami P2P — Role-Based Logistics Platform",
      shortTitle: "Gremami P2P",
      description:
        "A peer-to-peer logistics web app with a dynamic interface that changes by user role (Client to request / Courier to operate), suggested rates, and a network of active nodes by area.",
      tags: ["Dynamic Roles", "P2P Logistics", "Mobile-First", "Supabase"],
      linkLabel: "View platform",
      images: [
        {
          alt: "Gremami P2P interface with a role switch between client and courier.",
          caption: "Role-based interface",
        },
      ],
    },
    "elima-hub": {
      title: "Gadu Turnos — Scheduling and Appointment Management PWA",
      shortTitle: "Gadu Turnos",
      description:
        "A progressive web app for managing professional appointments and calendars, with day, week, and month views, booking lists, and client management.",
      tags: ["PWA", "Scheduling", "Online Bookings", "Dark UI"],
      linkLabel: "View platform",
      images: [
        {
          alt: "Gadu Turnos finance screen with a cash, expense and debt overview.",
          caption: "Finance: cash, expenses and debts",
        },
      ],
    },
    barone: {
      title: "Barone & Asociados Law Firm — Corporate Website",
      shortTitle: "Barone & Asociados",
      description:
        "End-to-end WordPress design and development for a law firm. Sober visual identity, mobile-first architecture, domain configuration, SSL certificate, and performance optimization.",
      tags: ["WordPress", "Web Design", "Technical SEO", "SSL"],
      linkLabel: "Visit live site",
      images: [
        {
          alt: "Corporate website of Barone & Asociados Law Firm.",
          caption: "Corporate website",
        },
      ],
    },
    lagroto: {
      title: "Dr. Leonardo A. Lagroto Law Firm — Corporate Website",
      shortTitle: "Dr. Leonardo A. Lagroto",
      description:
        "An institutional website focused on mobile conversion for a specialized law firm, with a clear service structure, optimized load times, and responsive design.",
      tags: ["WordPress", "Responsive", "High Conversion"],
      linkLabel: "Visit live site",
      images: [
        {
          alt: "Institutional website of Dr. Leonardo A. Lagroto Law Firm.",
          caption: "Institutional website",
        },
      ],
    },
  },
  capabilities: {
    kicker: "04 / Capabilities",
    title: "From data model to deployment.",
    note: "Four areas combined according to scope: product, infrastructure, and maintenance under the same delivery standard.",
    stack: "Next.js · TypeScript · Supabase · WordPress · WooCommerce",
    items: [
      {
        title: "SaaS & SuperAdmin Architecture",
        description: "Roles, permissions, relational databases, and metric panels.",
      },
      {
        title: "Installable PWAs",
        description: "Fast web apps installable on Android, iOS, and desktop.",
      },
      {
        title: "WordPress & WooCommerce",
        description: "Self-managed corporate sites and online stores with payment gateways.",
      },
      {
        title: "Integrations & AI",
        description: "AI-assisted workflows, webhooks, automations, and payment APIs.",
      },
    ],
  },
  methodology: {
    kicker: "05 / Methodology",
    titleLine1: "A short,",
    titleLine2: "verifiable process.",
    note: "From scope to production in three stages, with concrete deliverables at each step.",
    steps: [
      {
        title: "Scope Definition",
        timing: "(24 hrs)",
        description: "Feature, role, and delivery milestone mapping.",
      },
      {
        title: "Navigable Prototype",
        timing: "(72 hrs)",
        description: "First functional online environment to validate real flows.",
      },
      {
        title: "Deployment & Handover",
        timing: null,
        description: "Mobile device testing, optimization, and go-live.",
      },
    ],
    statement: "The best way to evaluate a system is to use it.",
    link: "Try the interactive demo",
  },
  media: {
    expand: "Expand",
    from: "from",
    demoGroupAria: "Interactive demo screenshots",
    openLightbox: "Expand capture",
  },
  lightbox: {
    kicker: "Expanded capture",
    close: "Close expanded capture",
    previous: "Previous capture",
    next: "Next capture",
    hint: "Swipe to explore",
    loading: "Opening capture…",
  },
  footer: {
    role: "Full-Stack Development · SaaS · WordPress",
    copyright: "© 2026 Franco Maldonado · Web & SaaS Development Portfolio",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { es, en };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export const languageInitScript = `(function(){try{var d=document.documentElement;var p=location.pathname;var isEn=p==="/en"||p.indexOf("/en/")===0;var s=localStorage.getItem("portfolio-lang");if(isEn){d.lang="en";d.dataset.lang="en";if(!s)localStorage.setItem("portfolio-lang","en");return;}d.lang="es";d.dataset.lang="es";var en=s==="en"||(!s&&(navigator.language||"es").toLowerCase().indexOf("en")===0);if(en){if(!s)localStorage.setItem("portfolio-lang","en");location.replace("/en");return;}if(!s)localStorage.setItem("portfolio-lang","es");}catch(e){}})();`;
