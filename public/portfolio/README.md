# Capturas del portafolio

Los originales de las 11 capturas se conservan en esta carpeta. La landing usa las versiones de
presentación de `clean/`, generadas con `scripts/prepare-captures.ps1`: recortan el chrome del
navegador y retiran widgets de mensajería para que ninguna captura exponga canales de contacto.
Si una captura no está disponible, la interfaz sirve una vista esquemática de `fallbacks/` con el
nombre del proyecto y su URL; nunca aparece un ícono de imagen rota.

Las vistas de `fallbacks/` son material de diseño del sitio, no capturas de producto: funcionan
como reemplazo elegante hasta que se carguen las imágenes reales.

| Archivo | Proyecto | Uso |
| --- | --- | --- |
| `paula-catalogo.jpg` | Gadu Control | Catálogo y filtros (demo) |
| `paula-ventas.jpg` | Gadu Control | Ventas a crédito (demo) |
| `paula-caja.jpg` | Gadu Control | Balance y ajustes (demo) |
| `gadu-dashboard.jpg` | Gestión GADU | Dashboard operativo |
| `gadu-asistente.jpg` | Gestión GADU | Asistente guiado |
| `sorteos-home.jpg` | Gadu Sorteos | Portada multi-idioma |
| `sorteos-demo.jpg` | Gadu Sorteos | Sorteo verificable |
| `gremami-roles.jpg` | Gremami P2P | Interfaz por rol |
| `elima-agenda.jpg` | Gadu Turnos | Finanzas: caja, gastos y deudas |
| `barone-web.jpg` | Barone & Asociados | Sitio corporativo |
| `lagroto-web.jpg` | Dr. Leonardo A. Lagroto | Sitio institucional |

## Especificaciones

- Formato `.jpg`; los originales pueden venir en 1366 × 768 px o 1280 × 720 px (ambos 16:9). El
  script normaliza a 1366 × 768 px antes de recortar.
- Las versiones de `clean/` miden 1366 × 738 px (o 1366 × 628 px en los estudios jurídicos, donde se
  recorta el widget flotante inferior) y se muestran en un marco 1366:738.
- Tamaño recomendado para futuras capturas: 1600 × 900 px, menos de 400 KB.
- Capturas sin datos personales de terceros ni canales de contacto visibles.
- Para reemplazar una captura: guardá el original con el nombre de la tabla y ejecutá
  `powershell -ExecutionPolicy Bypass -File scripts/prepare-captures.ps1`. Después reiniciá
  `npm run dev` o volvé a compilar; la disponibilidad se resuelve en el servidor.
- Si preferís usar una captura sin recorte, actualizá su `src` en `lib/projects.ts` a la ruta del
  original. La versión de presentación es solo la que se muestra por defecto.
