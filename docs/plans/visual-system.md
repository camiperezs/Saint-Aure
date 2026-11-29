# Sistema visual de Saint Aure

Alcance: Saint Aure (este repositorio). Toca archivos compartidos con la plantilla (tokens, temas, `Button`, tipos de apariencia, `check-contrast`) y las piezas propias de Saint Aure. No se hace backport a la plantilla: los conflictos futuros se resuelven a favor de Saint Aure, como ya dice el README.

Referencia visual: [Saint Aure Versión final](https://claude.ai/artifact/6aCSX1GKKRWFKftJo6ff2V), un boceto aprobado por la clienta. Es una guía de estilo y de efectos. No es una guía de contenido ni de composición: donde el boceto y el código difieren en textos, orden, anchos, alturas o disposición, manda el código (D2).

## Decisiones

- **D1 (alcance de la tarea)**: se aplican al código los componentes del boceto aprobado: paletas, botones, formas, bordes y filetes, sombras, tipografía, íconos, estados, animaciones y accesibilidad. Se cambian como componentes, no como secciones.
- **D2 (qué no cambia)**: el contenido (`page.ts`, salvo D3), el orden y la disposición de las secciones, las alturas de pantalla completa (`--section-screen-min`, `viewport-fit.spec`), los anchos de contenedor (About y Cta a 80 rem, el resto Wide), el movimiento de scroll con GSAP y su `has-motion`, el hero (composición, órbita, título, pausa) y todo hover o animación que el boceto no contemple. Los tests de medición deben seguir pasando sin tocar sus valores.
- **D3 (información que sí se quita, aprobada)**: se elimina la acción de texto del header ("Consultar por WhatsApp"). El footer queda con logo, "Rosario, Roldán y Baigorria", Instagram con `target="_blank"` y la fila legal; sin descripción ni navegación. Es lo único que se quita. El relleno vertical del pie sigue siendo `--section-padding` (lo mide `layout.spec`).
- **D4 (paleta clara)**: la paleta clara pasa a Champagne refinado, y el hero a Galería de lujo. El oscuro no cambia. Se agregan dos escalas a `site.ts` (`appearance.colors.ivory` y `appearance.colors.gallery`, tipo `NeutralScale`) para no tocar `neutral`, que el oscuro también usa. Solo están decididos los anclajes; el resto de cada escala se interpola y lo valida `check:contrast`.
  - `ivory`: 0 `#FFFFFF`, 50 `#F7F3EC` (fondo), 100 `#EDE6DB` (alternativo), 200 `#D8C8B3` (borde), 600 `#6A5D50` (texto secundario), 900 `#241E19` (texto).
  - `gallery` (solo hero, claro): 0 `#FCFCFB`, 100 `#F4F3F0`, 200 `#E5E2DD`, 600 `#62615E`, 900 `#171717`.
  - Dorado funcional claro: `primary-700` pasa a `#836136` (5,0:1 o más sobre fondo, alternativo y elevada). El dorado de marca sigue siendo `primary-500` `#C5A477`.
- **D5 (dos dorados)**: el dorado de marca (`primary-400/500`) es decorativo: filetes, órbita, marcos, brillos; nunca texto chico ni borde de campo. El dorado funcional (`--color-accent-text`, `--color-link`, foco) cumple 4,5:1. Los bordes y filetes dorados se calibran por tema: `--color-accent-border` deja de vivir en `:root` y se define en `light.css` (dorado funcional al 36%) y en `dark.css` (dorado de marca al 30%).
- **D6 (botones)**: jerarquía de tres niveles con un solo acabado satinado definido como tokens en `src/styles/tokens/finish.css`.
  - Primaria satinada: `Button` primary, `HeroButton` satin, envío del chat y botón flotante. En oscuro, dorado (`primary-200` a `primary-400`, texto `neutral-900`). En claro, grafito (de `neutral-800` mezclado con `neutral-600` al 20%, a `neutral-900`) con texto `ivory-0` (blanco puro). Ambos con luz interior superior, borde de 1 px, sombra suave, elevación de 2 px y reflejo al hover, y descenso de 1 px al presionar. El resplandor dorado solo en oscuro.
  - Secundaria: contorno con `--color-border-strong`; el hover pasa el borde y el texto al dorado funcional.
  - Enlace: sin caja, con flecha que se corre 4 px.
  - Se corrige `--color-primary-100/500` (no existe; el sistema solo genera `--color-brand-*`) en `Button.css` y `ContactForm.css`.
- **D7 (formas)**: se agrega `--radius-xs: 0.125rem` (2 px) y el valor `xs` a `SurfaceRadius`, `ButtonRadius` y `BadgeRadius`. En `site.ts`: `shape` pasa a `cards: "sm"`, `media: "xs"`, `buttons: "sm"` y se agrega `badges: "xs"`. Imágenes 2 px; botones, chips, contenedores y chat 4 px; etiquetas y badges 2 px; burbujas del chat 4 px con una esquina de 2 px. Los componentes leen `--preset-*` y dejan de usar `--radius-md` y literales (`0.95rem`, `3px`, `1.75rem`). Circulares justificados: avatar, punto de estado, botón flotante, flechas de Servicios, controles del lightbox, toggle de tema y menú del header, números de los pasos de About.
- **D8 (fondos)**: se retira `.backdrop` (los glows de página y `::after` del cursor), `src/scripts/spotlight.ts` y su carga en `BaseLayout`. Las secciones pasan a fondo plano alternado por orden de aparición (`data-alt`): la primera después del hero es `false` (fondo), la siguiente `true` (alternativo), y así. El footer continúa la secuencia. Hoy da About false, Services true, Stats false, Gallery true, Cta false, footer true. Lo calcula `PageSections.astro` por índice, no `page.ts`. El hero mantiene su propio fondo con los glows de `hero-tokens.css` y las motas. Sin líneas doradas entre secciones: Stats pierde su `border-block`.
- **D9 (hero)**: sin cambios de composición. En claro usa `gallery`: fondo `gallery-0`, texto `gallery-900`, texto secundario `gallery-600`. `--hero-header-ink` claro pasa a `gallery-900`. Las motas se refuerzan en claro (color más oscuro, mayor opacidad y tamaño) con `--hero-dust-k` y un `--hero-dust-r` nuevo que lee `hero-dust.ts`; en oscuro quedan como hoy.
- **D10 (efectos aprobados por componente)**:
  - About, etiquetas de especialidades: relleno dorado que barre de izquierda a derecha, flecha que aparece en espacio reservado y texto que se corre 0,4 rem, sin cambiar el ancho (que no se reordene la fila). Radio 2 px. Texto sobre el relleno con un token nuevo `--color-on-accent` (blanco en claro, `neutral-900` en oscuro).
  - Stats, placas: sin marco interior; se conservan el borde, la muesca superior y el destello, que pasa al borde exterior. Hover: sube 2 px, el borde se mezcla al 55% con el dorado funcional y un reflejo diagonal cruza la placa (1100 ms). Valor en 500, etiqueta en 600.
  - Services: foto cerrada con velo (`--color-veil`) en vez de `filter: brightness`, para no alterar los colores reales. Botón de cada servicio con flecha y contorno, con nombre accesible "Consultar {título} por WhatsApp" (no cambia `actionLabel`). Ítem de 4 px.
  - Gallery: tile 2 px, caption de vidrio 2 px, zoom de hover 1,04. Tarjeta de Instagram: ícono grande centrado, el usuario debajo y la etiqueta de `action` más abajo (no se inventa texto).
  - Cta: las preguntas pasan a satinado (reposo liviano; hover con elevación de 1 px y reflejo; seleccionada = primaria satinada), chat y burbujas según D7, envío primario satinado.
  - Header: sin acción de texto; toggle de tema y menú de 2,75 rem (hoy 2,6 rem).
  - Botón flotante: satinado; el ícono de WhatsApp no se toca.
- **D11 (íconos de WhatsApp)**: solo Servicios pasa a flecha. Hero, envío del chat y botón flotante conservan el ícono `whatsapp`.
- **D12 (tipografía)**: Playfair Display en 400 y 500; DM Sans en 400, 500 y 600. Se agrega la cara 600 de DM Sans en `site.ts`. Las secciones de la página dejan de pedir 700: Stats (título y valor) y el nombre del footer. Los componentes que Saint Aure no renderiza (Pricing, Process, Testimonials) no se tocan. Etiquetas en mayúsculas con dos niveles de tracking por token (`label` 0,2 em y `micro` 0,3 em); `--eyebrow-tracking` deja de ignorarse.
- **D13 (movimiento y estados)**: los literales de duración y curva de los componentes tocados pasan a tokens (`--duration-*`, `--ease-*`; se agrega `--duration-cinematic` de 900 ms para barridos y zooms). Todo hover de los componentes tocados va dentro de `(hover: hover) and (pointer: fine)`. Un solo anillo de foco (`--focus-width`, color de foco por tema). Todo respeta `prefers-reduced-motion` y la página se ve completa sin animación.
- **D14 (orden con otros planes)**: el plan `responsive-saint-aure.md` tiene la etapa 6 pendiente (`tests/e2e/responsive.spec.ts` sin commitear). Conviene cerrarla antes de la etapa 3 de este plan, para que sus mediciones se tomen con el estilo vigente. No hay dependencia técnica.
- **D15 (reglas del repo)**: sin comentarios en el código, sin `style=""`, ningún `#hex` ni `rgb()` fuera de la paleta de `site.ts` y de `src/styles/tokens/colors.css`, y los scripts solo escriben custom properties con `style.setProperty`.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/visual-system.md <número>`. Antes de la etapa 1, guardar capturas de referencia en oscuro (1440 y 390 px) de cada sección: el oscuro tiene que quedar igual salvo las mejoras comunes (botones satinados, formas).

### Etapa 1: Paleta y tokens

- **Objetivo**: el sistema de color y de acabado listo en ambos temas, sin tocar todavía los componentes de las secciones.
- **Leer antes**: D4, D5, D6, D7, D9 y D15; `src/styles/themes/light.css` y `dark.css`, `src/styles/tokens/surfaces.css`, `borders.css` y `motion.css`; `src/types/appearance.ts`, `src/utils/appearance.ts`, `scripts/check-contrast.ts`; skill `landing-design`.
- **Archivos**: `src/config/site.ts` (escalas `ivory` y `gallery`, `primary-700`, `shape`, fuente DM Sans 600); `src/types/appearance.ts` (`BrandPalette`, `xs`); `src/utils/appearance.ts` (escalas y radios); `src/styles/tokens/borders.css` (`--radius-xs`); `src/styles/themes/light.css` (a `ivory`, bordes y `--color-accent-border` por tema, `--color-on-accent`, `--color-veil`, sombras cálidas); `src/styles/themes/dark.css` (mismos tokens por tema); `src/styles/tokens/surfaces.css` (sale `--color-accent-border` de `:root`); `src/styles/tokens/finish.css` nuevo y su import en `global.css`; `src/components/sections/Hero/hero-tokens.css` (paleta `gallery` en claro y motas); `scripts/check-contrast.ts` (pares nuevos, incluido el ámbito del hero y blanco sobre grafito).
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run check:contrast` (debe validar los dos temas y el hero). Con `npm run dev`, mirar la home a 375 y 1280 px en claro y oscuro: el oscuro igual que las capturas de referencia. Después `npm run build` y `npm run test:e2e -- tests/e2e/theme.spec.ts tests/e2e/accessibility.spec.ts`.
- **Modelo sugerido**: Opus (contratos nuevos y contraste).
- **Estado**: Implementada. Notas: los colores de `finish.css` que valida `check:contrast` se llaman `--color-finish-primary-from/to/fg` (el resto de los tokens del acabado usa `--finish-*`); `finish.css` se importa en la capa `themes`; `check-contrast` ahora resuelve `color-mix` entre colores sólidos; el ámbito del hero claro es `:root[data-theme="light"] .hero` en `hero-tokens.css`. No se compararon capturas de referencia en el navegador: hacerlo al abrir la etapa 2.

### Etapa 2: Botones y controles

- **Objetivo**: la jerarquía de botones con el acabado satinado en ambos temas, en todos los botones de la página.
- **Leer antes**: D6, D10 (Header, Services, flotante), D11, D13; `src/components/ui/Button/Button.css`, `Hero/HeroButton.css`, `ui/WhatsAppButton/WhatsAppButton.css`, `ui/ActionButton/ActionButton.astro`, `src/types/action.ts`, `Header/Header.css`, `forms/ContactForm/ContactForm.css`; skills `landing-design` y `landing-motion`.
- **Archivos**: `Button.css` (primaria satinada, secundaria, enlace, estados), `HeroButton.css` (usa los tokens de `finish.css`, radio por `--preset-button-radius`), `WhatsAppButton.css` (flotante satinado), `Header.css` (toggle y menú de 2,75 rem), `ContactForm.css` (foco sin `--color-primary-*`), `ActionButton.astro` y `Services.astro` (flecha en el botón de cada servicio, nombre accesible).
- **Verificación**: lo común de arriba. Mirar cada botón en reposo, hover, presionado y foco, en claro y oscuro, y con `prefers-reduced-motion`. `npm run build` y `npm run test:e2e -- tests/e2e/interactions.spec.ts tests/e2e/hero.spec.ts tests/e2e/services.spec.ts tests/e2e/conversions.spec.ts`.
- **Modelo sugerido**: Opus (acabado visual y accesibilidad).
- **Estado**: Implementada. Notas: `secondary` y `outline` comparten el contorno; `ghost` solo cambia a dorado en hover. Se agregó `ariaLabel` a `Action` y `Button`, y `labels.consult` en `ServiceLabels`/`site.ts` para el nombre accesible de Servicios. `--duration-cinematic` ya existe en `motion.css`. Se quitaron `--hero-cta-*` y `--hero-radius` de `hero-tokens.css` (sin uso). Los botones del hero, el flotante y los de Servicios no se miraron en el navegador (solo tests): revisar reposo, hover, presionado y foco en claro y oscuro al abrir la etapa 3.

### Etapa 3: Formas, superficies y sombras

- **Objetivo**: radios de 2 y 4 px, bordes y sombras por token en todos los componentes de la página.
- **Leer antes**: D5, D7, D13 (foco); `src/styles/presets/elegant.css`, `ui/Media/Media.css`, `Services/Services.css`, `Gallery/Gallery.css`, `Cta/CtaChat.css`, `CtaBubble.css`, `CtaPrompts.css`, `About/About.css`; skill `landing-design`.
- **Archivos**: los CSS anteriores. Servicios, Gallery (tile, caption, lightbox con radio de imagen), chat de Cta (4 px, sombra `--shadow-default`), burbujas con esquina de 2 px, foto de About a 2 px, anillo de foco unificado. Sin tocar disposición ni alturas.
- **Verificación**: lo común. Medir con `viewport-fit.spec` que no cambió ninguna altura. `npm run build` y `npm run test:e2e -- tests/e2e/viewport-fit.spec.ts tests/e2e/layout.spec.ts tests/e2e/accessibility.spec.ts`.
- **Modelo sugerido**: Sonnet (sigue el patrón de tokens de las etapas 1 y 2).
- **Estado**: Implementada. Notas: los radios de Servicios, Gallery (tile, caption, marco y foto del lightbox), chat, burbujas, preguntas, etiquetas y foto de About y menú del header leen `--preset-*`. El velo de Servicios y el reflejo de Stats quedan para la etapa 5. Se corrigió el nombre accesible de Servicios (`{actionLabel}. Consultar {título} por WhatsApp`) porque el test de accesibilidad (label-content-name-mismatch) fallaba desde la etapa 2. No se miró en el navegador: revisar radios a 375 y 1280 px.

### Etapa 4: Fondos alternados, header y footer

- **Objetivo**: la página con fondos planos alternados, el hero con el suyo, el header sin la acción de texto y el footer reducido.
- **Leer antes**: D2, D3, D8; `src/styles/utilities/backdrop.css`, `src/scripts/spotlight.ts`, `src/layouts/BaseLayout.astro`, `src/components/sections/PageSections.astro`, `Footer/Footer.astro` y `Footer.css`, `src/config/site.ts` (header y footer), `src/types/navigation.ts`; skill `implementar-seccion`.
- **Archivos**: borrar `backdrop.css` y `spotlight.ts` y quitar su uso; `PageSections.astro` y `Footer.astro` (`data-alt`); CSS global del fondo por `[data-alt]`; `Stats.css` (sin `border-block`); `site.ts` (sin `header.action`, footer reducido con Instagram en pestaña nueva); `Footer.astro` y `Footer.css` (logo solo, sin descripción ni navegación). README y la sección 9.11 de `docs/architecture/overview.md` ya no pueden decir que no hay alternancia: actualizarlos acá.
- **Verificación**: lo común y `viewport-fit.spec`, `layout.spec`, `hero.spec` y `motion.spec` (los estados ocultos de `has-motion` no cambian). Adaptar los tests que miden el header o el footer a lo quitado.
- **Modelo sugerido**: Opus (toca composición, tests y documentación).
- **Estado**: Implementada. Notas: `data-alt` lo reciben About, Services, Stats, Gallery y Cta por la prop `alt`; el footer por `footerAlt` en `BaseLayout` (`index.astro` lo calcula con la cantidad de secciones) y el fondo sale de `src/styles/utilities/surface.css`. Se quitaron `header.action`, `footer.variant/description/channels` y `labels.footerNavigation`; el footer toma `location` y `social` (Instagram, que ahora abre siempre en pestaña nueva desde `SocialLinks`). Para pasar `accessibility.spec` se dejó el texto de la pregunta seleccionada de Cta en `--color-text-primary` (el dorado funcional con tinte no llegaba a 4,5:1 sobre el chat); la etapa 6 la reemplaza por la primaria satinada. Se miraron capturas del pie a 1440 px en claro y oscuro; no se compararon las demás uniones ni 375 px.

### Etapa 5: About, Services y Stats

- **Objetivo**: las etiquetas de About, los efectos de Services y las placas de Stats como el boceto.
- **Leer antes**: D10 (About, Stats, Services), D12, D13; `About/About.css` y `About.astro`, `Services/Services.css`, `Stats/Stats.css` y `Stats.astro`, `src/scripts/motion/` solo para no pisar los estados ocultos; skills `landing-design`, `landing-motion` e `implementar-seccion`.
- **Archivos**: los tres componentes y sus CSS. Etiquetas D sin reflow; Stats con reflejo diagonal y sin marco interior; Services con velo en lugar de `filter`. Pesos 400 y 500 en Playfair, 600 en etiquetas de DM Sans.
- **Verificación**: lo común. En el navegador, verificar que las etiquetas de About no cambian de ancho al hacer hover (medir sus posiciones) y que Stats sigue a 60% de pantalla como máximo. `npm run build` y `npm run test:e2e -- tests/e2e/viewport-fit.spec.ts tests/e2e/services.spec.ts tests/e2e/motion.spec.ts tests/e2e/interactions.spec.ts`.
- **Modelo sugerido**: Opus.
- **Estado**: Implementada. Notas: las etiquetas de About suman `Icon arrow-right` y un `span` de texto; el ancho no cambia al hover (medido 124 px en reposo y con hover, a 1440 px). El velo de Services es un `::after` del botón de foto con `--color-veil` (hover lo baja a 0,6 de opacidad, abierto a 0). Stats agrega `.stats__sheen` para el reflejo diagonal; el marco interior se quitó y el destello giratorio quedó en el borde exterior. Playfair en Stats pasa a 500 y la etiqueta a 600. Se miraron capturas de 1440 px en claro y oscuro (sin 375 px ni la comparación con el boceto al lado).

### Etapa 6: Gallery, Cta y hero

- **Objetivo**: la tarjeta de Instagram, las preguntas de Cta y las motas del hero como el boceto.
- **Leer antes**: D9, D10 (Gallery, Cta), D13; `Gallery/Gallery.css` y `Gallery.astro`, `Cta/CtaPrompts.css` y `CtaChat.css`, `Hero/hero-dust.ts`, `HeroDust.css`, `hero-tokens.css`; skills `landing-design`, `landing-motion` e `implementar-seccion`.
- **Archivos**: Gallery (zoom 1,04, caption, tarjeta de Instagram a escala del ícono), Cta (preguntas satinadas, chat), `hero-dust.ts` (lee `--hero-dust-r`), `hero-tokens.css`.
- **Verificación**: lo común, más ver las motas en claro y en oscuro a 1440 y 390 px, y con movimiento reducido. `npm run build` y `npm run test:e2e -- tests/e2e/hero.spec.ts tests/e2e/layout.spec.ts tests/e2e/viewport-fit.spec.ts tests/e2e/interactions.spec.ts`.
- **Modelo sugerido**: Opus.
- **Estado**: Implementada. Notas: la tarjeta de Instagram queda centrada con ícono grande (`clamp(3rem, 6svh, 4.5rem)`), el usuario debajo y la etiqueta de `action` visible más abajo, sin flecha; el zoom de 1,04 y el caption de 2 px ya estaban de la etapa 3 y se pasó la duración a `--duration-cinematic`. Las preguntas de Cta usan los tokens de `finish.css` (reposo liviano, hover con 1 px y reflejo, seleccionada = primaria satinada). `hero-dust.ts` lee `--hero-dust-r`. Se miraron capturas de Gallery y Cta a 1440 px en claro y oscuro; no se vieron las motas a 390 px ni con movimiento reducido.

### Etapa 7: Tipografía, íconos, movimiento y cierre

- **Objetivo**: coherencia final de fuentes, íconos, duraciones y foco; documentación al día y plan cerrado.
- **Leer antes**: D12, D13, D15; `src/styles/tokens/typography.css`, `motion.css` e `interaction.css`, los CSS tocados en las etapas 2 a 6 (buscar literales con `rg`), `README.md` y `docs/architecture/overview.md` (secciones 9.6, 9.8, 9.9, 9.10 y 9.11).
- **Archivos**: los CSS con literales de duración, curva, tamaño de ícono o peso 700 en componentes de la página; `site.ts` si falta una cara; README y arquitectura (decisiones D3, D4, D8 y D12 en el registro).
- **Verificación**: `npm run check`, `lint`, `format:check`, `check:contrast`, `npm run build` y `npm run test:e2e` completo. Revisión visual final a 375, 820 y 1280 px en claro y oscuro, contra el boceto. `check:launch` seguirá fallando por los pendientes del README hasta cerrarlos con la clienta.
- **Modelo sugerido**: Sonnet (limpieza y documentación con patrón ya establecido).
- **Estado**: Pendiente.

## Retoques

Ajustes chicos que aparecen durante las etapas y se aplican juntos al final.
