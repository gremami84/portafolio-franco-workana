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

Los originales de las 11 capturas están en `public/portfolio/` y se conservan intactos. La landing
usa versiones de presentación en `public/portfolio/clean/`: el script
`scripts/prepare-captures.ps1` recorta el chrome del navegador y retira widgets de mensajería de las
capturas para cumplir la política de publicación, sin modificar los originales. Si reemplazás una
captura, ejecutá el script para regenerar su versión de presentación.

Mientras una captura real no exista, se sirve una vista esquemática desde
`public/portfolio/fallbacks/`; nunca aparece una imagen rota. La galería abre un lightbox accesible
con teclado y un escenario desplazable en mobile.

## Modo día/noche y acentos

El header incluye un interruptor de modo y un selector de acento. La preferencia se guarda en
`localStorage` y, en la primera visita, se respeta `prefers-color-scheme`. Los acentos disponibles
son Esmeralda, Ámbar y Grafito; todos ajustan variables CSS en modo claro y oscuro. El tema se
aplica antes del primer paint mediante un script inline para evitar destellos.

## Estructura

```text
.
├─ app/
│  ├─ globals.css          Sistema de diseño, temas claro/oscuro y componentes
│  ├─ icon.svg             Favicon
│  ├─ layout.tsx           Metadatos, tipografías, script de tema y layout raíz
│  └─ page.tsx             Composición de secciones y entradas del lightbox
├─ components/
│  ├─ capabilities.tsx     Capacidades técnicas (4 tarjetas)
│  ├─ demo-gallery.tsx     Galería de la demo (server)
│  ├─ featured-demo.tsx    Demo destacada y enlace al catálogo público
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
│  ├─ site-header.tsx      Header fijo, menú móvil y progreso de lectura
│  └─ theme-controls.tsx   Interruptor de modo y selector de acento
├─ lib/
│  ├─ media.ts             Resolución de capturas en build time
│  ├─ projects.ts          Contenido tipado del portafolio
│  └─ theme.ts             Constantes, script de arranque y acentos
├─ public/
│  ├─ og.png               Imagen para Open Graph
│  └─ portfolio/
│     ├─ clean/            Versiones de presentación de las capturas
│     ├─ fallbacks/        Vistas esquemáticas pre-renderizadas
│     ├─ *.jpg             Originales de las 11 capturas
│     └─ README.md         Nombres, especificaciones y proceso
├─ scripts/
│  ├─ audit-content.mjs    Auditoría de contenido
│  └─ prepare-captures.ps1 Recorte/limpieza de capturas para presentación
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
