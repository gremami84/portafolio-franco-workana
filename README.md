# Portafolio · Franco Maldonado

Landing page de una sola página para portafolio profesional: desarrollo full-stack, arquitectura
SaaS multiusuario, PWAs y sitios WordPress. Construida con Next.js (App Router), TypeScript,
Tailwind CSS 4 y Lucide Icons. Lista para desplegar en Vercel.

## Requisitos

- Node.js 20.9 o superior
- npm 10 o superior

## Puesta en marcha

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000`.

## Scripts

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servir el build |
| `npm run audit:content` | Auditar textos y código contra la política anti-evasión |

## Variables de entorno

| Variable | Requerida | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recomendada en producción | URL pública absoluta para canonical y Open Graph, por ejemplo `https://tu-proyecto.vercel.app` |

Sin la variable, el build usa la URL de Vercel disponible en el entorno o, en local,
`http://localhost:3000`, solo como base de metadatos.

## Deploy en Vercel

1. Importá el repositorio en Vercel.
2. Framework preset: **Next.js** (detectado automáticamente).
3. Build command: `npm run build`. Output: `.next` (por defecto).
4. Agregá `NEXT_PUBLIC_SITE_URL` con el dominio final del proyecto.
5. Deploy.

## Capturas reales

Colocá las imágenes en `public/portfolio/` con los nombres indicados en
[`public/portfolio/README.md`](public/portfolio/README.md). Mientras una captura real no exista, se
sirve una vista esquemática pre-renderizada desde `public/portfolio/fallbacks/`; nunca aparece una
imagen rota. La galería abre un lightbox accesible con teclado y zoom horizontal en mobile.

## Estructura

```text
.
├─ app/
│  ├─ globals.css          Sistema de diseño y componentes
│  ├─ icon.svg             Favicon
│  ├─ layout.tsx           Metadatos, tipografías y layout raíz
│  └─ page.tsx             Composición de secciones y entradas del lightbox
├─ components/
│  ├─ capabilities.tsx     Capacidades técnicas (4 tarjetas)
│  ├─ demo-gallery.tsx     Galería de la demo (server)
│  ├─ featured-demo.tsx    Demo destacada
│  ├─ hero.tsx             Hero, ficha y métricas
│  ├─ lightbox.tsx         Visor de capturas accesible
│  ├─ media-controller.tsx Isla cliente que conecta capturas y lightbox
│  ├─ media-frame.tsx      Marco de captura con botón superpuesto
│  ├─ media-visual.tsx     Imagen real o fallback esquemático
│  ├─ methodology.tsx      Metodología en 3 pasos
│  ├─ portfolio.tsx        Grilla de proyectos (server)
│  ├─ portfolio-filters.tsx Filtros cliente con manipulación de atributo
│  ├─ project-card.tsx     Tarjeta de proyecto
│  ├─ project-media.tsx    Capturas y disparadores de proyecto
│  ├─ safe-image.tsx       next/image con fallback
│  ├─ site-footer.tsx      Footer
│  └─ site-header.tsx      Header fijo, menú móvil y progreso de lectura
├─ lib/
│  ├─ media.ts             Resolución de capturas en build time
│  └─ projects.ts          Contenido tipado del portafolio
├─ public/
│  ├─ og.png               Imagen para Open Graph
│  └─ portfolio/
│     ├─ fallbacks/        Vistas esquemáticas pre-renderizadas
│     └─ README.md         Nombres y especificaciones de capturas
├─ scripts/
│  └─ audit-content.mjs    Auditoría de contenido
├─ .design/
│  ├─ direction.md         Dirección de diseño
│  ├─ memory.md            Memoria de QA y ajustes
│  └─ og.html              Fuente de la imagen Open Graph
├─ next.config.ts
├─ postcss.config.mjs
├─ tsconfig.json
└─ package.json
```

## Accesibilidad y rendimiento

- HTML semántico, landmarks, jerarquía de encabezados y skip link.
- Foco visible, navegación por teclado en filtros, menú móvil y lightbox.
- `prefers-reduced-motion` respetado en animaciones y scroll.
- Contraste AA en texto y controles.
- Imágenes optimizadas con `next/image`; sin dependencias de UI pesadas.
- Contenido estático renderizado en el servidor; interactividad acotada a componentes cliente.

## Política de contenido

El sitio no incluye teléfonos, correos, enlaces de mensajería, formularios de contacto ni redes
sociales. Los únicos enlaces externos son los sitios y demos de los proyectos listados. Ejecutá
`npm run audit:content` antes de publicar.
