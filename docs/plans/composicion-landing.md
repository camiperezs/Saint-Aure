# Composición de la landing

Alcance: **plantilla** (componentes, estilos, tokens, tests) y **cliente** (`page.ts`, `src/assets/images/`, `public/`). Saint Aure es el único cliente de este repositorio.

Problema: el hero y las cinco secciones se resolvieron una por una, cada una con su alto, su relleno y su fondo. Se leen como plantillas distintas apiladas: `min-block-size: 100svh` en Services, Gallery y Cta, rellenos propios en cada una, fondos planos sin relación (solo el hero tiene glows) y cortes secos entre secciones.

## Orden y alto de las secciones

| Orden | Sección               | Componente | Alto                                                              |
| ----- | --------------------- | ---------- | ----------------------------------------------------------------- |
| 1     | Hero                  | `Hero`     | Pantalla completa                                                 |
| 2     | Sobre mí              | `About`    | Lo que mida su contenido                                          |
| 3     | Servicios             | `Services` | Pantalla completa                                                 |
| 4     | Trayectoria (banner)  | `Stats`    | Lo que mida; banner bajo, alrededor de media pantalla como máximo |
| 5     | El trabajo habla solo | `Gallery`  | Pantalla completa                                                 |
| 6     | Contacto              | `Cta`      | Pantalla completa                                                 |

## Decisiones

- **D1 — Fondo continuo (opción A).** Una sola capa de fondo detrás de todo `<main>`, que continúa el lenguaje del hero (glows dorados) hacia abajo y se apaga de forma gradual. Las secciones no pintan fondo propio. Se acabó la alternancia `background` / `background-alt` entre secciones. Si una sección necesita separarse (por ejemplo el banner), lo hace con borde fino (`--color-border-subtle`) o un velo traslúcido, nunca con un color plano distinto.
- **D2 — "Pantalla completa" significa `min-block-size: 100svh` con el contenido centrado y con márgenes propios.** El contenido tiene que caber en una pantalla a 1366×768 (se mantiene la regla 2 de `implementar-seccion`, ver D8) y llevar relleno vertical suficiente para no verse pegado a los bordes ni al header. "Lo que mida" significa sin `min-block-size`, con el relleno estándar.
- **D3 — Un solo ritmo vertical.** Todas las secciones usan los mismos tokens de relleno de `src/styles/tokens/spacing.css`. Se agregan tokens para "sección de pantalla completa" y "sección de contenido" y se eliminan los `clamp()` propios de cada sección. El hero conserva su alto propio por ser la apertura.
- **D4 — Todo color sale de la paleta.** Ningún hex ni `rgb()`/`rgba()` fuera de `src/config/site.ts` (que es donde se define la paleta). Los colores de `hero-tokens.css`, el lightbox de Gallery, `hero-dust.ts`, `HeroOrbit.css`, `HeroButton.css`, `borders.css`, `themes/dark.css` y `Stats.css` pasan a `color-mix()` sobre los tokens `--color-*`. Los glows del hero se vuelven tokens compartidos (`--glow-*`) que usa también el fondo continuo.
- **D5 — Sin estilos en línea.** Ningún atributo `style=""` en `.astro` ni asignaciones a `element.style` en scripts (CSP). Hoy `grep` no encuentra atributos; la etapa 5 lo comprueba también en scripts.
- **D6 — Sin comentarios en todo el proyecto**, ni siquiera los útiles: CSS, `.astro`, `.ts`, `.js`, `.mjs`, `.yml`, `.toml`, `.json5`. Aplica a lo que se escriba en cada etapa desde ahora. La limpieza de lo existente (~100 comentarios en 40 archivos) es la etapa 5. Atención: los scripts de `src/scripts/inline/` llevan hash en la CSP, así que al quitarles comentarios hay que recomprobar la build y los tests de CSP.
- **D7 — Imágenes por sección, sin nombres originales.** Todas las imágenes que usa la página van a `src/assets/images/<seccion>/` (`hero/`, `about/`, `services/`, `gallery/`) con nombres que digan qué son y se importan desde `page.ts`. `public/works/` desaparece. Lo que no se usa y es original de la clienta (los `WhatsApp Image…`, `hero-v2.png`, `logo.png`, `cc22ef70….jpg`, el resto de fotos sin usar) se mueve a `design/originals/` (fuera de `public/`, no se publica). `public/brand/logo.webp` queda donde está porque lo usan `site.ts` y el manifest. Actualiza la regla 7 de `implementar-seccion`.
- **D8 — Regla 2 de `implementar-seccion` corregida** (ya aplicado en la sesión de planificación): una sección entra en una pantalla; la pantalla completa solo la piden las secciones de la tabla de arriba, y las demás miden lo que su contenido necesita. La regla 4 de "sin comentarios" también se agregó.
- **D9 — Revisión por página entera.** La verificación de cada etapa incluye captura de página completa a 1366×768, 1440×900 y 1920×1080 (claro y oscuro) mirando las uniones entre secciones, no solo cada sección por separado.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/composicion-landing.md <número>`.

### Etapa 1: Tokens y fondo continuo

- **Objetivo**: existe una capa de fondo común detrás de `<main>` que continúa el glow del hero hacia abajo, y el hero termina fundiéndose con ella. Los tokens de relleno y de alto de sección están definidos. Los colores del hero son tokens de la paleta.
- **Leer antes**: D1, D3, D4, D6; skill `landing-design`; `implementar-seccion` (reglas 2 y 3); `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/components/sections/Hero/Hero.css`, `Hero/hero-tokens.css`, `src/styles/tokens/spacing.css`, `src/styles/tokens/surfaces.css`, `src/styles/themes/light.css` y `dark.css`.
- **Archivos**: `src/styles/tokens/spacing.css` (tokens de sección), `src/styles/tokens/surfaces.css` (tokens `--glow-*`), `src/layouts/BaseLayout.astro` o `src/pages/index.astro` (capa de fondo), un CSS nuevo para esa capa en `src/styles/utilities/` o junto al layout, `Hero/hero-tokens.css`, `Hero/Hero.css`.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run check:contrast`, `npm run build`. En el navegador: hero + inicio de About a 1366×768 y 1920×1080, claro y oscuro; el corte entre ambos no se nota como línea.
- **Modelo sugerido**: Opus (diseño visual y tokens).
- **Estado**: Implementada. Quedó así, para las etapas siguientes:
  - Glows compartidos en `surfaces.css`: `--glow-warm`, `--glow-soft`, `--glow-core`, `--glow-band`, `--glow-ambient`, con valores por tema. El hero los usa directamente; los `--hero-glow-*`, `--hero-brown`, `--hero-band`, `--hero-amb` y `--hero-bg` ya no existen.
  - El fondo continuo es la clase `.backdrop` en `<main>` (`src/styles/utilities/backdrop.css`): un `::before` con glows posicionados en `svh` (96, 150, 235, 330, 430) que se apagan hacia abajo. El hero ya no pinta fondo y su `.hero__bg` se desvanece con `mask-image`. Se ve en todas las páginas que usan `BaseLayout`.
  - Tokens nuevos: `--header-height` (`layout.css`), `--section-screen-min`, `--section-padding-screen` y `--section-padding-content` (`spacing.css`). Las etapas 2 y 3 los aplican.
  - `hero-tokens.css` y `hero-dust.ts` ya no tienen hex ni `rgba()`: el polvo lee `--hero-dust` como color CSS.

### Etapa 2: About y Services

- **Objetivo**: About mide lo que su contenido y Services ocupa la pantalla con márgenes equilibrados, ambos sin fondo propio y con el relleno común.
- **Leer antes**: D1, D2, D3, D6, D9; skills `implementar-seccion` y `landing-design`; `About/About.astro` y `About.css`, `Services/Services.astro` y `Services.css`, `tests/e2e/viewport-fit.spec.ts`.
- **Archivos**: los CSS de About y Services (quitar `background`, `min-block-size` propio y `clamp()` de relleno; usar los tokens de la etapa 1), `viewport-fit.spec.ts`.
- **Verificación**: lo de siempre más `npx playwright test viewport-fit services` (rehacer la build antes). Capturas de página completa de hero → About → Services.
- **Modelo sugerido**: Opus.
- **Estado**: Implementada. Quedó así, para las etapas siguientes:
  - Services: `min-block-size: var(--section-screen-min)` y `padding-block: var(--section-padding-screen)` (69 px a 1366×768, 81 px a 1440×900, 96 px a 1920×1080), sin fondo propio. Mide justo `100svh`. Las tarjetas del acordeón conservan su `--color-background` (son tarjetas, no fondo de sección).
  - About: `padding-block: var(--section-padding-content)` (mismo valor que antes, 46–65 px). Mide 679 / 785 / 839 px. Sin comentarios en `About.css`.
  - `viewport-fit.spec.ts` acepta `fill: true` en una sección para exigir también que ocupe la pantalla. Por ahora solo lo tiene Services; la etapa 3 se lo suma a Gallery y Cta.
  - Los espacios internos con `clamp()` (márgenes del eslogan de About, cabecera y navegación de Services) no son relleno de sección y quedaron como estaban.

### Etapa 3: Stats, Gallery y Cta

- **Objetivo**: Stats es un banner de alto propio, Gallery y Cta ocupan la pantalla con márgenes equilibrados, sin fondos planos propios. El glow del Cta sale del sistema de fondo y no de un `::before` suelto. La página completa se lee como una sola.
- **Leer antes**: D1 a D4, D6, D9; skills `implementar-seccion` y `landing-design`; `Stats/Stats.css`, `Gallery/Gallery.css`, `Cta/Cta.css`.
- **Archivos**: esos tres CSS (en Gallery, los colores del lightbox pasan a tokens), `viewport-fit.spec.ts`. Si el banner necesita otro marcado, `Stats/Stats.astro`.
- **Verificación**: lo de siempre más `npx playwright test viewport-fit`. Capturas de página completa de principio a fin, claro y oscuro. Revisar especialmente Services → Stats → Gallery.
- **Modelo sugerido**: Opus.
- **Estado**: Implementada. Quedó así, para las etapas siguientes:
  - Stats ya no lleva `data-theme="dark"` (decisión de Camila en la sesión): sigue el tema de la página. Sin fondo propio, `padding-block: var(--section-padding-content)`, filetes `--color-accent-border` arriba y abajo y tarjetas con `--surface-panel-bg` (velo traslúcido). Las cifras van en degradé de `--color-accent-text` y el destello usa `--color-accent-text`. Mide 436 / 488 / 528 px (57 %, 54 %, 49 % de la pantalla).
  - Gallery: `min-block-size: var(--section-screen-min)` y `padding-block: var(--section-padding-screen)`. El lightbox sigue siempre oscuro, con `--lightbox-ink` (`neutral-0`), `--lightbox-night` (`neutral-950`) y `color-mix()`; ya no tiene hex ni `rgb()`.
  - Cta: sin `::before`. El resplandor detrás del teléfono es un sexto glow de `.backdrop` anclado a `calc(100% - 50svh)` (el final de `<main>`). En escritorio, pantalla completa con `--section-padding-screen`; en móvil, `--section-padding-content`.
  - `viewport-fit.spec.ts`: `fill: true` también en Gallery y Cta.
  - Los CSS de Stats, Gallery y Cta quedaron sin comentarios.

### Etapa 4: Imágenes por sección

- **Objetivo**: las imágenes están en `src/assets/images/<seccion>/` con nombres claros, `page.ts` las importa, `public/works/` ya no existe y los originales sin usar están en `design/originals/`.
- **Leer antes**: D7; `src/content/page.ts`, `src/types/image.ts`, `src/types/gallery.ts`, `src/components/ui/Media/Media.astro`, `src/utils/image-sizes.ts`; `grep` de `works/` en `docs/`, `README.md` y `tests/`.
- **Archivos**: `public/works/*` (mover), `src/assets/images/*`, `design/originals/`, `src/content/page.ts`, y los tipos y componentes que hoy aceptan `src` como texto si hace falta que acepten `ImageMetadata` (Gallery y las tarjetas de Services). Documentación que nombra `public/works/`.
- **Verificación**: lo de siempre, `npm run build`, `npx playwright test` completo. Revisar que las imágenes de Gallery, Services y About se vean igual que antes. `grep -r "public/works\|/works/"` sin resultados fuera de `design/`.
- **Modelo sugerido**: Sonnet (mover, renombrar y ajustar imports), salvo que los tipos pidan rediseño.
- **Estado**: Implementada. Quedó así, para las etapas siguientes:
  - Imágenes en `src/assets/images/{hero,about,services,gallery}/` con nombres descriptivos, importadas desde `page.ts` (también las de Services y Gallery, que ya no llevan `width`/`height` a mano). `Service.image` pasó a aceptar `Image` completo.
  - `public/works/` ya no existe: los originales sin usar quedaron en `design/originals/works/`.
  - README y regla 7 de `implementar-seccion` actualizados. Build y `playwright test` completo pasan (137 ok, 37 omitidos por proyecto).

### Etapa 5: Sin comentarios, sin colores sueltos, sin estilos en línea

- **Objetivo**: ningún comentario en el proyecto, ningún color fuera de la paleta y ningún estilo en línea.
- **Leer antes**: D4, D5, D6. Obtener la lista con `grep` en lugar de leer archivos enteros: comentarios (`/\*`, `<!--`, `^\s*//`, `#` en yml/toml), colores (`#[0-9a-f]{3,8}`, `rgb(`, `rgba(`) fuera de `site.ts`, y `style=` / `.style.` en `src/`.
- **Archivos**: todos los de `src/`, `tests/`, `scripts/`, `.github/workflows/ci.yml`, `netlify.toml`, `astro.config.mjs`, `eslint.config.js`, `playwright.config.ts`. Excepciones: `src/config/site.ts` conserva la paleta (es la fuente de los tokens) y los archivos de `.claude/skills/` (son documentación). Los `<!-- -->` y `//` dentro de textos de `src/content/legal/` no son comentarios.
- **Verificación**: lo de siempre, `npm run build` y `npx playwright test` completo (los scripts inline cambian de hash: confirmar que la CSP y `consent`/`theme` siguen pasando), `npm run check:contrast`, `npm run check:launch`. `grep` final sin resultados.
- **Modelo sugerido**: Sonnet.
- **Estado**: Implementada. Quedó así, para las etapas siguientes:
  - Sin comentarios en `src/` (salvo `config/site.ts`, que no se tocó) ni en `tests/`. El `eslint-disable` de `google-analytics.ts` pasó a una regla en `eslint.config.js`, y `no-empty` admite `catch {}` vacíos (almacenamiento que puede fallar).
  - Colores: `HeroOrbit.css`, `HeroButton.css`, `dark.css` y `borders.css` usan `--color-neutral-*` con `color-mix()`. Se dejó `tokens/colors.css` con las escalas de estado (success, warning, danger, info): son tokens globales de definición, no colores sueltos.
  - Estilos en línea: ninguno en `.astro`. `lightbox.ts` ya no asigna propiedades de diseño: solo `style.setProperty` de variables CSS (`--lightbox-photo`, `--lens-x`, `--lens-y`, `--lens-size`, `--lens-position`) que `Gallery.css` consume. El CSSOM no choca con la CSP y la lupa necesita seguir al puntero.
  - Build, `playwright test` completo (137 ok) y `check:contrast` pasan. `check:launch` falla solo por datos del cliente (robots noindex y favicon de plantilla), no por esta etapa.

### Etapa 6: Verificación global y cierre

- **Objetivo**: la landing completa verificada como una sola página, tests actualizados y documentación al día.
- **Leer antes**: D9; `tests/e2e/viewport-fit.spec.ts`, `docs/architecture/overview.md`, `README.md`, `.claude/skills/implementar-seccion/SKILL.md`.
- **Archivos**: `tests/e2e/viewport-fit.spec.ts` (pantalla completa para Services, Gallery y Cta; "no más de una pantalla" para About y Stats), documentación de arquitectura y README, tabla de secciones de la skill.
- **Verificación**: `npm run check`, `lint`, `format:check`, `build`, `npx playwright test` completo, `npm run check:launch`. Capturas de página completa a 1366×768, 1440×900, 1920×1080 y 390 px, en claro y oscuro, miradas de punta a punta.
- **Modelo sugerido**: Opus.
- **Estado**: Implementada. Quedó así:
  - `viewport-fit.spec.ts` nombra el contrato en cada test ("ocupa" para Services, Gallery y Cta; "entra en" para hero, About y Stats). El hero no lleva `fill`: su alto tiene tope en 62rem (992 px a 1920×1080) por D3, así que no ocupa la pantalla en pantallas altas, y eso es a propósito.
  - Alturas medidas (1366 / 1440 / 1920): hero 768 / 900 / 992, About 679 / 785 / 839, Stats 436 / 488 / 528, y Services, Gallery y Cta igual a la pantalla. Sin scroll horizontal a 390 px.
  - La tabla de altos y las reglas de fondo continuo y relleno pasaron a la regla 2 de `implementar-seccion` (ya no remite a este plan) y a la sección 9.11 de `docs/architecture/overview.md`. El README tiene un resumen y la tabla de secciones corregida (Hero único).
  - Para cerrar el plan faltan los retoques.

## Retoques

Ajustes chicos que aparecen durante las etapas y se aplican juntos al final.

- En claro, la sombra (`--hero-photo-fx`) y la base de la foto del hero se cortan en línea recta en el borde inferior del hero (`overflow: hidden`). Ya pasaba antes de la etapa 1; ahora que el fondo es continuo se nota un poco más. Ver si conviene desvanecer la base de la foto.
- Al llegar a una sección de pantalla completa por ancla (`#services`), `scroll-padding-block-start: 5rem` de `global.css` la deja 80 px más abajo, el header se oculta al bajar y quedan 80 px de About arriba y la navegación de Services cortada abajo. Ver si las secciones de pantalla completa llevan `scroll-margin-block-start` negativo para quedar alineadas al borde superior. Ya pasaba antes de la etapa 2.
- A 1920×1080 queda un hueco de unos 350 px entre el final de la grilla de Gallery y el contenido del Cta (relleno inferior de Gallery más el centrado vertical del Cta, cuyo contenido es más bajo que la pantalla). A 1366 casi no se nota. Ver si Gallery centra su contenido o si el Cta se alinea más arriba.
