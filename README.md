# Saint Aure

Landing de Saint Aure: peinados para novias, balayage, colorimetría y alisados en Rosario, Roldán y Baigorria. Sitio estático hecho con Astro y CSS nativo, publicado en Netlify.

## Pendientes antes de abrir la indexación

`npm run check:launch` falla hasta resolver lo siguiente:

- [ ] **Indexación**: pasar `seo.robots` a `"index, follow"` en `src/config/site.ts` cuando `https://saint-aure.com.ar` responda con HTTPS.
- [ ] **Favicon**: reemplazar `public/favicon.svg` por el isotipo de la marca.
- [ ] **Horarios**: cargar `business.openingHours` cuando la clienta los confirme.
- [ ] **Texto y foto de About**: confirmar la cita, los pasos y el nombre del profesional.
- [ ] **Servicios**: confirmar categoría, «incluye» y modalidad, y las duraciones de Balayage y Colorimetría (`src/content/page.ts`).
- [ ] **Testimonios reales**: reemplazar los 3 «Clienta de ejemplo», con permiso de cada clienta.
- [ ] **Textos legales**: hacer revisar `src/content/legal/privacy.md` y `terms.md`, y confirmar el WhatsApp de contacto.

## Requisitos

- Node.js 24
- npm

## Inicio rápido

```bash
npm install
npm run dev
```

## Scripts

| Script                   | Qué hace                                                                     |
| ------------------------ | ---------------------------------------------------------------------------- |
| `npm run dev`            | Servidor de desarrollo                                                       |
| `npm run build`          | Build de producción en `dist/`                                               |
| `npm run preview`        | Sirve la build de producción localmente                                      |
| `npm run check`          | Verificación de tipos (TypeScript strict)                                    |
| `npm run lint`           | ESLint                                                                       |
| `npm run format`         | Formatea el código con Prettier                                              |
| `npm run format:check`   | Verifica el formato sin modificar archivos                                   |
| `npm run check:contrast` | Valida el contraste WCAG 2.2 AA de la paleta en ambos temas                  |
| `npm run test:e2e`       | Pruebas en navegador (Playwright y axe-core). Requiere `npm run build` antes |
| `npm run check:launch`   | Falla si queda contenido provisorio. Se corre antes de publicar              |

## Estructura

```text
src/
├── components/       Layout, secciones y componentes base
├── config/site.ts    Marca, colores, textos, navegación, SEO y analítica
├── content/          Contenido de la página (page.ts) y textos legales
├── icons/            Íconos SVG
├── integrations/     Formularios y analítica
├── layouts/          BaseLayout
├── pages/            Rutas
├── scripts/          Interacción en el navegador
├── styles/           Tokens, temas y utilidades
├── types/            Contratos de contenido y configuración
└── utils/            Lógica compartida
```

## Movimiento

La home usa GSAP (`ScrollTrigger` y `SplitText`) empaquetado en `src/scripts/motion/index.ts`, que carga solo en la home (presupuesto: 60 kB gzip).

- `has-motion` en `<html>` lo agrega `src/scripts/inline/motion-init.js` solo con `prefers-reduced-motion: no-preference`; los estados iniciales ocultos viven en CSS bajo esa clase. Sin JS, con movimiento reducido o si el módulo no arranca en 3 s, la página se ve completa y estática.
- Al animar con GSAP un estado que el CSS oculta bajo `has-motion`, no usar `clearProps` sobre esa propiedad.
- Si se agrega un estado inicial oculto nuevo, sumarlo a `REVEALED` en `tests/e2e/motion.spec.ts`.

## Hero y header

- El hero vive en `src/components/sections/Hero/` y arma piezas chicas (`HeroEyebrow`, `HeroTitle`, `HeroButton`, `HeroOrbit`, `HeroPhoto`, `HeroDust`, `HeroPause`), cada una con su `.astro`, su `.css` y, si tiene comportamiento, su `.ts`. La paleta de ambos temas está en `hero-tokens.css`.
- Contenido en `page.hero` (`src/content/page.ts`), tipado por `src/types/hero.ts`.
- El movimiento del hero es CSS dentro de `prefers-reduced-motion: no-preference`. Las motas son un canvas que se detiene fuera de pantalla. Un botón de pausa (WCAG 2.2.2) guarda la elección en `localStorage` (`saint-aure:hero-motion`).
- El header (`src/components/layout/Header/`) es fijo, con isotipo, navegación centrada y toggle de tema.
- El logo está en `public/brand/logo.webp` y no en `src/assets/` porque `check:contrast` y `check:launch` importan `site.ts` con node plano, que no puede importar imágenes.

## Composición de la página

Las secciones alternan fondo por orden de aparición (`data-alt`, calculado en `PageSections.astro`). About, Services, Gallery y Cta ocupan la pantalla menos el header (`--section-screen-min`); Stats es un banner que mide su contenido. Las opiniones de Google (`Testimonials`, variante `bento`) van entre Gallery y Cta, miden su contenido y entran en una pantalla; la cantidad de opiniones (`summary.count` en `page.ts`) se actualiza a mano. Lo mide `tests/e2e/viewport-fit.spec.ts`.

## Analítica y privacidad

Google Analytics se configura en `site.ts` (`analytics`) y no carga hasta que el visitante acepta el aviso de cookies. Registra `contact_click`, `cta_click` y `generate_lead`. La CSP incluye los dominios de Google solo si `analytics` está configurado.

## Despliegue

Netlify. La configuración de build, la versión de Node y los encabezados de seguridad están en [netlify.toml](netlify.toml).
