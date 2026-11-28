# Componentes únicos: header, hero, botón flotante y About

Alcance: **cliente (Saint Aure)**. Este repositorio es solo de Saint Aure, así que los componentes base se adaptan en su lugar. No se crean componentes paralelos ni carpetas aparte para el cliente.

## Por qué existe este plan

La etapa anterior (About en tres zonas, variante J2 del boceto) se hizo de una vez y sin verificar contra el boceto. Esta revisión encontró lo siguiente.

### Hallazgos sobre el resultado visual

| #   | Hallazgo                                                                                                                                                                                                                                                 | Evidencia                                                                                       |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| H1  | La sección no entra en una pantalla. Mide 1261 px a 1440×900 y 1231 px a 1366×768. El resto de las secciones mide entre 565 y 1010 px, y hero y Services miden justo 100 % del alto.                                                                     | Medición con Playwright en 1920×1080, 1440×900 y 1366×768.                                      |
| H2  | El titular de About mide 64,4 px y el de las demás secciones 56 px. `SectionTitle` con `accent` multiplica el tamaño por 1,15 (`SectionTitle.css:72`). En la etapa anterior se dijo que se usaban los tamaños reales del proyecto y no era cierto.       | `SectionTitle.css`, computed style a 1440×900. El hero usa 80 px.                               |
| H3  | El relleno vertical de cada sección es `clamp(5rem, 10vw, 9rem)` (144 px arriba y 144 px abajo en 1440). Está pensado para scroll largo, no para una pantalla.                                                                                           | `--section-spacing-airy` en `spacing.css`.                                                      |
| H4  | La foto no coincide con el boceto: tiene esquinas redondeadas (`--radius-md`), sombra, marco desplazado y aro de color. El boceto la muestra recta y sin marco.                                                                                          | `.about__image-wrap` en `About.css` (reutilizado sin revisar).                                  |
| H5  | La foto de prueba es de 237×650 px. Astro la convierte a un webp de 22 kB y se ve blanda. Hasta que llegue la foto definitiva hay que dejarla bien recortada, sin pretender que se vea nítida.                                                           | `dist/_astro/about-profile.*.webp`.                                                             |
| H6  | El ícono de WhatsApp no es uno solo. Hero, catálogo de Services y CTA usaban `whatsapp`; el flotante y el valor por defecto de `resolveAction` usan `message`. En la etapa anterior se unificó hacia `message`, que es la dirección equivocada (ver D7). | `src/client/hero-stage.ts:33`, `ServiceCatalog.astro:110`, `WhatsAppButton.astro`, `action.ts`. |

### Hallazgos sobre la arquitectura

| #   | Hallazgo                                                                                                                                                                                                                                            |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | **Dos hero.** `src/components/sections/Hero/` (genérico, con `src/types/hero.ts`, `src/scripts/motion/hero.ts` y `page.hero`) sigue en el repo solo para el catálogo `/dev/components`. El real es `src/client/HeroStage/`.                         |
| A2  | **Dos About.** `About.astro` conserva las variantes `split`, `centered` e `image-background` que Saint Aure no usa, y se le sumó `AboutProfile.astro` al lado. Además `AboutProfile.astro` importa `Quote.css` sin usar el componente `Quote`.      |
| A3  | **Dos fuentes de estilo para el header.** `Header.astro` y `Header.css`, más `src/client/header-stage.css`, que lo pisa desde afuera y se importa en `BaseLayout.astro`.                                                                            |
| A4  | **Carpeta `src/client/` paralela.** Contiene 7 piezas con nombres genéricos o poco precisos (`Eyebrow`, `StageTitle`, `StageButton`, `StageOrbit`, `StagePhoto`, `StageDust`, `MotionPause`) y un `hero-stage.ts` de contenido aparte de `page.ts`. |
| A5  | **Residuos de About.** `badge` en el tipo y en `about.ts` (movimiento), `.about__badge` en CSS, `.about__badge` en `motion.spec.ts`, `about.webp` y `hero.webp` sin uso.                                                                            |
| A6  | **Nombres.** `AboutProfile`, `HeroStage`, `StageX`, `header-stage`: el nombre de la sección ya dice qué es. Una sección se llama `About`, `Hero`, `Header`, sin sufijos ni prefijos como `Section`, `Profile`, `Stage`.                             |

## Decisiones

- **D1: pantalla de referencia.** Una sección "entra en una pantalla" cuando su alto es menor o igual a `100svh` menos el alto del header, medido a 1366×768 (el piso). Tiene que cumplirse también a 1440×900 y 1920×1080, en tema claro y oscuro. Con zoom al 100 %.
- **D2: escala común.** Los tamaños de texto y el relleno vertical se definen una sola vez en los tokens (`src/styles/tokens/typography.css` y `spacing.css`) y dependen del alto de la pantalla además del ancho (por ejemplo `clamp(2rem, min(4vw, 5.5svh), 3.5rem)`). Ninguna sección fija su propio tamaño de titular. Se elimina el multiplicador 1,15 de `SectionTitle`.
- **D3: el boceto manda.** Antes de dar por terminada una sección se compara contra el boceto aprobado a la misma resolución. Donde el boceto no tiene un recurso (esquinas redondeadas, marco, sombra, tarjeta), la sección tampoco lo tiene.
- **D4: un componente por sección.** `Hero`, `About`, `Header` y el botón flotante existen una sola vez, sin variantes que Saint Aure no use. Se adaptan los componentes base de `src/components/`. `src/client/` se elimina.
- **D5: sin residuos en lo que se toca.** Header, hero, botón flotante y About quedan sin código, tipos, estilos, scripts, tests, imágenes ni documentación sin uso. El resto de las secciones (Services, Gallery, Stats, CTA y las que la plantilla trae y Saint Aure no usa) se limpian una por una cuando se trabajen. Es una decisión de Camila.
- **D6: nombres precisos.** El nombre dice qué es y no repite el contexto. Sección: `About`. Piezas de una sección: `AboutSteps`, no `AboutSectionSteps`. Archivos: `kebab-case` para scripts y CSS compartidos, `PascalCase` para componentes. Nada de `Section*`, `*Profile`, `*Stage`, `Custom*` ni `Saint*`.
- **D7: un solo ícono de WhatsApp.** Todos los botones de WhatsApp (hero, Services, About, CTA y flotante) usan el ícono `whatsapp`. Es el que ya usaban hero, Services y CTA. `resolveAction` y `WhatsAppButton` lo usan por defecto y las páginas no lo repiten. Si `message` queda sin uso, se borra. _Esta decisión corrige la etapa anterior; si Camila prefería la burbuja de chat para todos, cambia solo el nombre del ícono por defecto._
- **D8: foto del profesional.** Se guarda como `src/assets/images/about-portrait.png` (ya hecho). Es de prueba. Al llegar la definitiva se reemplaza el archivo con el mismo nombre. Se usa `object-fit: cover` con el recorte centrado en el cabello y sin radio, marco ni sombra (D3).
- **D9: sencillez.** Un componente `About.astro` con su `About.css`. Sin variantes, sin banderas de configuración, sin helpers para un solo uso. El contenido va en `page.ts` y el tipo en `src/types/about.ts` con solo los campos que se usan.
- **D10: el contrato se prueba.** Se agrega un test e2e que mide que cada sección ya corregida entra en la pantalla (D1). Empieza con Header + Hero + About y cada sección nueva se suma al test cuando se trabaja.

## Estado de partida

Quedan sin commitear los cambios de la etapa anterior (`AboutProfile.astro`, `About.css`, `About.astro`, `PageSections.astro`, `page.ts`, `about.ts`, tests y `overview.md`). La etapa 2 los rehace. No se deben commitear tal como están.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/componentes-unicos.md <número>`. Todas se rigen por la skill `implementar-seccion`.

### Etapa 1: escala común y test de pantalla

- **Objetivo**: los tamaños de texto y el relleno vertical dependen del alto de la pantalla, `SectionTitle` no agranda el titular y existe un test que mide que header, hero y About entran en una pantalla a 1366×768, 1440×900 y 1920×1080.
- **Leer antes**: D1, D2, D10. `src/styles/tokens/typography.css`, `src/styles/tokens/spacing.css`, `src/components/ui/SectionTitle/SectionTitle.css`, `tests/e2e/layout.spec.ts`. Skill `landing-design`.
- **Archivos**: los tokens de tipografía y espaciado, `SectionTitle.css`, `tests/e2e/viewport-fit.spec.ts` (nuevo). Los tokens son globales: al terminar se revisa con capturas que Services, Gallery, Stats y CTA siguen legibles. Sus ajustes finos quedan para cuando se trabajen.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, y el nuevo `viewport-fit.spec.ts` (el caso de About puede quedar marcado como pendiente hasta la etapa 2). Capturas de Hero, Services, Gallery, Stats y CTA a 1366×768 y 1440×900. `npm run check:contrast` si se toca algún color.
- **Modelo sugerido**: Opus (tokens globales y criterio visual).
- **Estado**: Implementada. Titular 42,2 px a 1366×768 y 49,5 px a 1440×900 (56 px desde 1920×1080); relleno `airy` 84 / 99 px. `SectionTitle` ya no multiplica. El hero va bajo el header (overlay), así que su test compara contra `innerHeight` completo. About mide 960 px a 1366×768 y 1004 px a 1440×900 (antes 1231 y 1261): sigue fuera, lo resuelve la etapa 2 (su test está en `fixme`).

### Etapa 2: About único

- **Objetivo**: `About.astro` es el único componente About y muestra el boceto J2 (titular con especialidades y botón, retrato alto, tres pasos verticales, cita ancha con firma) sin esquinas, marco ni sombra en la foto, y entra en una pantalla según D1.
- **Leer antes**: D1 a D6, D8, D9. Boceto aprobado: <https://claude.ai/artifact/W2oVF1fTLkw7wDxR2anb6R> (J2, versión 5; leerlo con la herramienta Artifact). `src/components/sections/About/*`, `src/types/about.ts`, `src/components/sections/PageSections.astro`, `src/content/page.ts`. Skills `landing-design` y `implementar-seccion`.
- **Archivos**:
  - Se reescribe `About.astro` y `About.css`. Se borra `AboutProfile.astro`.
  - `src/types/about.ts` queda con un solo tipo, sin `badge`, `centered` ni `image-background`.
  - `src/scripts/motion/about.ts` pierde el código del badge.
  - Se actualizan `PageSections.astro`, `page.ts` (sección About), `src/dev/*` si referencian variantes, `tests/e2e/motion.spec.ts` (`.about__badge`) y `accessibility.spec.ts`.
  - Se borran `src/assets/images/about.webp` y todo lo que quede sin referencias (`Quote.astro` si ya no se usa).
  - `docs/architecture/overview.md`: sección About.
- **Verificación**: lo de la etapa 1 más `npx playwright test -g "About|#about"`. Capturas de la sección a 1366×768, 1440×900, 1920×1080 y 390 px, en claro y oscuro, comparadas con el boceto. El test `viewport-fit` de About en verde.
- **Modelo sugerido**: Opus (diseño visual y ajuste fino de alturas).
- **Estado**: Implementada. `About.astro` único (sin variantes, `AboutProfile` y badge borrados, `about.webp` borrado; `Quote` se conserva porque lo usa `src/dev/UiPrimitives.astro`). Foto recta sin marco. Usa `--section-spacing-compact`, columnas 5,2/2,8/4,6fr y cita con `svh`: mide 680 px a 1366×768 (disp. 696), 804 a 1440×900 y 945 a 1920×1080; test `viewport-fit` en verde. En 390 px mide 1517 px sin desbordar. Titular 42,2 / 49,5 / 56 px.

### Etapa 3: Hero único

- **Objetivo**: existe un solo hero, `src/components/sections/Hero/`, con el diseño actual de Saint Aure, sin cambio visual ni de movimiento. `src/client/` ya no tiene hero.
- **Leer antes**: D4 a D6, D9. README, sección "Saint Aure: hero y header propios". `src/client/HeroStage/*` y sus piezas, `src/components/sections/Hero/*`, `src/types/hero.ts`, `src/scripts/motion/hero.ts` y `index.ts`, `src/dev/*`, `tests/e2e/hero-stage.spec.ts`.
- **Archivos**:
  - Se mueven las piezas del hero a `src/components/sections/Hero/` con nombres precisos (`Hero.astro`; las piezas como `HeroTitle`, `HeroPhoto`, `HeroDust`, etc. según lo que hagan) y se borra la versión genérica.
  - `hero-stage.ts` pasa a `page.hero` en `page.ts`. `page.hero` se reescribe con el contenido real.
  - Se borran `src/types/hero.ts` (variantes sin uso), `motion/hero.ts` y sus referencias, `hero.webp`, y las entradas de hero en `src/dev/`.
  - Se renombra `hero-stage.spec.ts` y se actualiza README.
- **Verificación**: lo de la etapa 1. Captura del hero antes y después a 1366×768 y 1440×900: tienen que verse igual. `npx playwright test hero` y `motion`.
- **Modelo sugerido**: Sonnet (mover y renombrar sin cambiar el aspecto), con captura comparada.
- **Estado**: Implementada. Hero en `src/components/sections/Hero/` (`HeroEyebrow`, `HeroTitle`, `HeroButton`, `HeroOrbit`, `HeroPhoto`, `HeroDust`, `HeroPause`, `hero-tokens.css`); contenido en `page.hero` con tipo nuevo en `src/types/hero.ts`. Borrados el hero genérico, `motion/hero.ts`, `hero.webp` y las entradas del catálogo. `hero-stage.webp` pasó a `hero-photo.webp`, la clave de pausa a `saint-aure:hero-motion` y el spec a `hero.spec.ts`. Capturas antes/después a 1366×768 y 1440×900, claro y oscuro: idénticas salvo las motas aleatorias. `header-stage.css` y `src/client/` quedan para la etapa 4 (el header usa `--hero-header-ink`).

### Etapa 4: header, botón flotante y cierre

- **Objetivo**: `Header.astro` y `Header.css` son la única fuente del header, el botón flotante y todos los botones de WhatsApp usan el mismo ícono (D7), `src/client/` ya no existe y el plan se cierra.
- **Leer antes**: D4 a D7. `src/components/layout/Header/*`, `src/client/header-stage.css`, `src/client/stage-tokens.css`, `src/layouts/BaseLayout.astro`, `src/components/ui/WhatsAppButton/*`, `src/utils/action.ts`, `src/icons/index.ts`, `src/components/sections/Services/ServiceCatalog.astro`.
- **Archivos**:
  - Se mueven los estilos de `header-stage.css` a `Header.css` y se borra el archivo. Los tokens de `stage-tokens.css` pasan a donde se usan.
  - Se quita la bandera `headerOverlay` si la entrada del hero la hace innecesaria.
  - `resolveAction` y `WhatsAppButton` pasan a `whatsapp` por defecto. Se borra `message` si queda sin uso.
  - Se limpian los `icon: "whatsapp"` repetidos en `page.ts` y `ServiceCatalog.astro`.
  - Se borra `src/client/`.
  - Cierre del plan: `docs/architecture/overview.md`, README (secciones "movimiento" y "hero y header propios"), `.claude/skills/README.md`, y se borra este plan.
- **Verificación**: `npm run build` y `npm run test:e2e` completo, `npm run check:launch` (va a seguir fallando por los datos pendientes de la clienta: confirmar que solo falla por eso). Capturas del header y del botón flotante en claro y oscuro, a 375 y 1366 px.
- **Modelo sugerido**: Sonnet.
- **Estado**: Pendiente.

## Retoques

Ajustes chicos que aparecen durante las etapas y se aplican juntos al final.

- Reemplazar `about-portrait.png` por la foto definitiva del profesional cuando llegue (misma ruta y nombre).
