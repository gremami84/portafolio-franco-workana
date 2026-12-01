# Direction — "Sistema en producción"

## PRODUCT / USER / PRIMARY GOAL
Portafolio de una sola página para Franco Maldonado, desarrollador full-stack y arquitecto SaaS.
El lector es un cliente de Workana evaluando criterio técnico y capacidad de entrega. Debe entender,
en cinco segundos, que construye sistemas multiusuario reales y que puede probar uno sin registrarse.
Acción primaria: abrir la demo interactiva. Acción secundaria: recorrer el portafolio filtrable.

## VISUAL DIRECTION
Editorial técnica y sobria: papel cálido, tinta casi negra, verde pino como única señal y una retícula
de reglas finas. Se siente como un cuaderno de ingeniería bien cuidado, no como una landing de plantilla.

## HIERARCHY
1. H1 tipográfico del hero (grande, asimétrico, con cierre en verde pino).
2. La tarjeta oscura de la demo destacada (único bloque de color pleno de la página).
3. Los títulos de proyecto y sus capturas.
4. Métricas, capacidades y metodología como capas de lectura rápida.

## LAYOUT
Shell de 1280 px con márgenes fluidos. Hero en 12 columnas: 8 de titular, 4 de ficha técnica alineada
abajo. Banda de demo como tarjeta contenida y oscura con marcas de registro en las esquinas. Portafolio
en grilla de 2 columnas con medios 4:3 y texto fuera de la tarjeta. Capacidades en asimetría 4/8
(intro + matriz 2×2). Metodología en tres columnas unidas por una regla superior. Navegación fija,
delgada, siempre legible.

## TYPOGRAPHY
Display y cuerpo: Plus Jakarta Sans (variable), con tracking negativo en titulares y pesos 500–700.
Metadatos, índices, tags, cifras y URLs: IBM Plex Mono 400/500. Escala fluida con clamp; los titulares
mandan, el cuerpo nunca compite. Sin mayúsculas forzadas sobre el copy del brief.

## COLOR
- Papel `#F4F1EA` — fondo principal cálido, evita el blanco de plantilla.
- Superficie `#FBF9F5` — medios y fichas.
- Tinta `#14150F` — texto y botón primario.
- Tinta suave `#3C3D34` / apagado `#6F6D61` — jerarquía secundaria.
- Línea `#D9D4C7` / línea fuerte `#B9B3A4` — retícula y bordes, no sombras.
- Pino `#174A3A` (hover `#0E3328`) — única señal: enlaces, foco, acentos, CTA.
- Arena `#E8DFCD` — texto y bordes sobre la banda oscura.
- Fondo demo `#0B1D17` — el único bloque pleno, para anclar la mirada.

## DENSITY / INTERACTION
Densidad media-alta en metadatos, amplia en titulares. Interacciones: scroll suave con offset de header,
filtros de portafolio con transición y estado activo, lightbox con teclado, menú móvil desplegable,
progreso de lectura en el header. Foco visible siempre. Nada de hover que oculte información esencial.

## RESPONSIVE STRATEGY
360–767: una columna, header compacto con panel de navegación, hero sin ficha lateral (la ficha pasa
debajo del copy), galería de demo apilada, filtros desplazables, capacidades en lista, pasos apilados.
768–1023: grilla 2 columnas para portafolio y capacidades; hero aún apilado.
1024+: composición asimétrica de 12 columnas y ficha técnica al costado.

## MOTION
Personalidad precisa y calma. Entrada del hero en dos tiempos (texto y ficha), transiciones de 160–240 ms,
easing `cubic-bezier(.2,.7,.2,1)`. El latido del punto de estado es el único movimiento continuo.
`prefers-reduced-motion` elimina desplazamientos y latidos; conserva cambios de opacidad.

## IMAGERY
Mixed: capturas reales cuando existan en `/public/portfolio/`; mientras tanto, mockups esquemáticos
dibujados en CSS con la estructura de cada producto (catálogo, métricas, caja, agenda, red, editorial).
Nunca un ícono de imagen rota ni una captura inventada.

## SIGNATURE
La retícula de registro: reglas de 1 px, índices monoespaciados y marcas de esquina en la tarjeta de demo.
El visitante recuerda la banda verde profunda con la demo y su galería.
