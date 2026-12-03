# Design memory — Franco Maldonado portfolio

## Tokens
- Paper `#F4F1EA`, surface `#FBF9F5`, ink `#14150F`, muted `#5E5C51`, hairline `#D9D4C7`.
- Single signal: pine `#174A3A`; dark demo canvas `#0B1D17`; sand `#E8DFCD`.
- Type: Plus Jakarta Sans (display/body) + IBM Plex Mono (metadata).
- Spacing system 4/8/12/16/24/32/48/64/96; 2 px radii on controls and media.

## What the critique caught
- Metadata was set too small (8.5–9.5 px); raised to 10.5–14.5 px, mobile descriptions to 14.5 px.
- Hero was too tall on mobile; metrics became a three-up strip and hero padding was tightened.
- Demo sat below the fold; hero reduced from 1,089 px to 868 px at 390 px.
- Mobile lightbox did not magnify; now opens a 680 px-wide scrollable stage with a pan hint.
- Two law-firm fallbacks were identical; they now use distinct editorial layouts (light vs dark).
- GADU used retail-sales KPIs and the raffle reused the sales chart; both got dedicated variants.
- Internal anchors used an external-link arrow; corrected to a right arrow.
- Repeated link names and new-tab links lacked context; accessible names now include the project and tab notice.

## Performance decisions
- All schematic previews are pre-rendered PNGs under `public/portfolio/fallbacks/`; the runtime
  serves them through `next/image`, so the HTML does not carry hundreds of decorative nodes.
- The filter grid and project cards are server-rendered. Only the filter island and one media
  controller hydrate; the lightbox is dynamically imported.
- Mobile entrance animations are disabled; micro type was raised without reintroducing layout noise.
- Build verified with Next.js 16.4.6, TypeScript clean, static route `/`.

## Lesson
Pre-render decorative UI into assets instead of hydrating it: visual intent survives, while the
initial main-thread cost drops dramatically.

## i18n
- Content lives in the typed lib/i18n.ts dictionary; / renders ES and /en renders EN from the same components.
- The ES/EN switch persists portfolio-lang, detects the browser language only on a first visit, and updates document.documentElement.lang before navigation.
- Metadata, Open Graph, image alts/captions, lightbox, filters and theme controls are localized; no visible copy is hardcoded in components.
