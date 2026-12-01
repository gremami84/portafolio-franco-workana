# Capturas del portafolio

Colocá acá las capturas reales con estos nombres exactos. Mientras un archivo no exista, la
interfaz sirve una vista esquemática pre-renderizada desde `fallbacks/` (misma proporción), con el
nombre del proyecto y su URL. Nunca se muestra un ícono de imagen rota.

Las vistas de `fallbacks/` son material de diseño del sitio, no capturas de producto: funcionan
como reemplazo elegante hasta que se carguen las imágenes reales.

| Archivo | Proyecto | Uso |
| --- | --- | --- |
| `paula-catalogo.jpg` | Paula M Control | Catálogo vivo y filtros (demo) |
| `paula-ventas.jpg` | Paula M Control | Panel de ventas y métricas (demo) |
| `paula-caja.jpg` | Paula M Control | Arqueo y cierre de caja (demo) |
| `gadu-dashboard.jpg` | Gestión GADU | Dashboard operativo |
| `gadu-asistente.jpg` | Gestión GADU | Asistente guiado |
| `sorteos-home.jpg` | Gadu Sorteos | Portada multi-idioma |
| `sorteos-demo.jpg` | Gadu Sorteos | Sorteo verificable |
| `gremami-roles.jpg` | Gremami P2P | Interfaz por rol |
| `elima-agenda.jpg` | ELIMA HUB | Agenda semanal |
| `barone-web.jpg` | Barone & Asociados | Sitio corporativo |
| `lagroto-web.jpg` | Dr. Leonardo A. Lagroto | Sitio institucional |

## Especificaciones

- Formato `.jpg` (o convertí a `.webp` y actualizá el campo `src` en `lib/projects.ts`).
- Relación de aspecto 4:3; la primera captura de la demo se muestra en 16:9.
- Tamaño recomendado: 1600 × 1200 px (demo principal 1920 × 1080 px), menos de 400 KB.
- Capturas sin datos personales de terceros ni canales de contacto visibles.
- Después de agregar archivos, reiniciá `npm run dev` o volvé a compilar: la disponibilidad se
  resuelve en el servidor al generar la página.
