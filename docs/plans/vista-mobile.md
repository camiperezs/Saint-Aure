# Vista mobile de Hero, About y Contacto

Alcance: componentes de este repositorio (se adaptan en su lugar, según `implementar-seccion`). No cambia el diseño de escritorio.

Boceto aprobado: artifact <https://claude.ai/artifact/NJyHFQNVYKHx1JzBVAyS8D>, sección **"Flujo elegido"** (los tres teléfonos Hero → About → Contacto). Leerlo con la herramienta Artifact (`action: read`) antes de cada etapa. El desplegable "Ver el diagnóstico y los cuatro ejemplos" es exploración descartada, no especificación. El boceto mide un teléfono de 300 × 620 px; los tamaños se pasan a la pantalla real en proporción (300 px de boceto = 100 vw, 620 px = 100 svh).

Diagnóstico de partida (iPhone 13, 390 × 844): el hero mide 811 px, con una foto de 40 svh que pisa el eyebrow, y el flotante encima de la bajada. About mide 1639 px, con la foto recién en la segunda pantalla y los tags en tres filas. Contacto mide 1156 px, con 10 chips en 8 filas; el mensaje y "Do your magic" quedan una pantalla más abajo del chip elegido.

## Decisiones

- **D1**: "Mobile" para About y Contacto es `max-width: 39.9375rem` (menos de 40rem). El hero sigue usando su corte actual (`width < 64rem`); los cambios del hero van dentro de ese bloque.
- **D2**: Los textos no se recortan. Mobile muestra los mismos textos de `page.ts` que escritorio (bajada completa del hero, los tres párrafos de About, las descripciones completas de los pasos). Solo cambia la composición. No se toca `page.ts`.
- **D3**: Hero mobile = Ejemplo 1 "Ajuste fino" del boceto. La foto con la órbita baja a unos 34 svh de alto (boceto: 210 de 620 px) y a unos 63 vw de ancho como máximo. El eyebrow "Saint Aure" queda debajo de la foto, sin que el pelo lo pise. Los dos botones van uno debajo del otro, a todo el ancho: "Book your glam" (satin) y "Explore my art →" como botón con borde fino, a todo el ancho y centrado. Se quita el `padding-inline-end: 4.5rem` de `.hero__actions`, que hoy deja lugar al flotante.
- **D4**: El botón flotante de WhatsApp se oculta debajo de 40rem mientras se ve el hero o la sección de Contacto (`#cta`), y aparece en el resto. En escritorio no cambia. La visibilidad se resuelve con un `IntersectionObserver` en un script del módulo (sin script inline, por la CSP), con transición de opacidad y desplazamiento que respeta `prefers-reduced-motion`. Mientras está oculto no recibe foco (`inert` o `tabindex="-1"` + `aria-hidden`).
- **D5**: About mobile = portada del Ejemplo 2 "Inmersiva" + pasos desplegables del Ejemplo 3. El orden es este:
  1. La foto de Tomás a todo el ancho, sin el gutter lateral, de unos 53 svh de alto (boceto: 330 de 620 px). La parte de abajo se funde con el fondo mediante `mask-image`, no con un color, porque el fondo es el `.backdrop` continuo. El eyebrow y el título "Hola, soy Tomás." van superpuestos sobre la parte baja de la foto.
  2. Los párrafos (los tres, por D2).
  3. Los tags de especialidades en una sola fila que se desliza en horizontal, sin barra de scroll y sangrando hasta el borde de la pantalla.
  4. Los pasos como desplegables: el número en círculo, el título y un `+`/`–` a la derecha, separados por líneas finas. El primero viene abierto. Cada encabezado es un `<button aria-expanded aria-controls>`, y el texto siempre está en el HTML. En escritorio los pasos se ven siempre abiertos, sin botones visibles como tales.
  5. La cita y el autor, como hoy.
- **D6**: Contacto mobile = Ejemplo 4 con las opciones fuera del chat. El orden es: eyebrow, título, **descripción completa** (hoy no se ve entera en mobile: revisar por qué), carril de opciones y tarjeta de chat.
  - **Carril**: los 10 chips en una sola fila con scroll horizontal y `scroll-snap`, sin barra visible, sangrando hasta el borde de la pantalla. Para que se entienda que se desliza solo quedan dos señales discretas: el último chip visible queda cortado bajo un degradé hecho con `mask-image` a la derecha (y a la izquierda cuando ya se deslizó), y debajo va una línea de 2 px con un tramo dorado que indica la parte visible y avanza con el scroll. Sin etiquetas del tipo "deslizá", sin flecha y sin animación de aviso: Camila las descartó por poco elegantes.
  - **Chat**: el chat ocupa todo el alto que queda en la pantalla. La sección mide `min-block-size: var(--section-screen-min)`, la tarjeta es `flex: 1` y el hilo crece. Lleva el encabezado (logo, nombre y caption), la burbuja del mensaje elegido abajo del hilo y "Do your magic" al pie. No hay burbuja de entrada de Tomás. Al tocar un chip cambia la burbuja, como hoy.
- **D7**: Ya están hechos, pero sin commit al escribir este plan: la paginación del lightbox centrada en mobile (`Gallery.css`) y el footer mobile ordenado (`Footer.css`, logo al lado del contacto, copyright y legales en columna a la izquierda). Se commitean junto con este plan.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/vista-mobile.md <número>`. Todas cargan `implementar-seccion` y comparan capturas a 390 px con el teléfono correspondiente del boceto. La regla de "entra en una pantalla" se sigue midiendo en escritorio: cada etapa verifica que escritorio no cambió.

### Etapa 1: Hero mobile

- **Objetivo**: el hero a 390 px se ve como el teléfono "1 · Hero" del boceto. La foto es más chica, el eyebrow está libre y los dos botones van a todo el ancho.
- **Leer antes**: D1, D2 y D3; el boceto; `src/components/sections/Hero/Hero.css` (bloque `width < 64rem`), `HeroButton.astro` y `HeroButton.css`; la skill `landing-design`.
- **Archivos**: `src/components/sections/Hero/Hero.css`, y `HeroButton.css` solo si la variante `arrow` necesita el borde en mobile.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npx playwright test hero.spec viewport-fit.spec`. Capturas a 390 × 844 y 375 × 667, en claro y oscuro, al lado del boceto. Una captura de escritorio a 1366 × 768 para confirmar que no cambió.
- **Modelo sugerido**: Opus (diseño visual).
- **Estado**: Implementada. Foto a `min(63vw, 31rem, 34svh × proporción)` con órbita al 106 %, eyebrow a `--space-5` debajo de la foto, acciones en grilla a todo el ancho y "Explore my art" con borde `--hero-line` (token nuevo en `hero-tokens.css`) debajo de 64rem. A 390 × 844 el hero mide 843 px. Hasta la etapa 2 el flotante pisa "Explore my art" en mobile: el test de `hero.spec` que lo comprobaba quedó solo para 820 y 1280 px.

### Etapa 2: Botón flotante oculto en hero y Contacto

- **Objetivo**: debajo de 40rem el flotante no aparece mientras se ve el hero o `#cta`, y aparece con una transición suave en el resto de la página.
- **Leer antes**: D1 y D4; `src/components/ui/WhatsAppButton/WhatsAppButton.astro` y `.css`; `src/layouts/BaseLayout.astro` (dónde se monta el flotante); la skill `landing-motion`.
- **Archivos**: `WhatsAppButton.astro` y `.css`, un script nuevo en `src/scripts/` (por ejemplo `floating-whatsapp.ts`) y un test en `tests/e2e/interactions.spec.ts` (oculto en el hero, visible en About, oculto en `#cta`, a 390 px; siempre visible a 1280 px). Reemplaza los casos de 360 y 390 px que la etapa 1 sacó del test "el botón flotante no tapa las acciones del hero" en `hero.spec.ts`.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npx playwright test interactions.spec`. Probarlo a mano con scroll a 390 px y con movimiento reducido.
- **Modelo sugerido**: Sonnet (script chico con patrón conocido).
- **Estado**: Implementada. `src/scripts/floating-whatsapp.ts` observa `.hero` y `.cta` con un `IntersectionObserver` que solo mira el cuarto de abajo de la pantalla (`rootMargin: -75% 0 0 0`), donde está el botón, y marca `data-floating-visible` cuando ninguna de las dos lo ocupa. Así reaparece en el footer aunque Contacto siga asomando arriba. Debajo de 40rem, sin ese atributo el botón queda con `visibility: hidden`, opacidad 0 y desplazado `--space-4`: eso ya lo saca del foco y del árbol de accesibilidad, así que no hizo falta `inert`. Las duraciones salen de los tokens, que valen 0 con movimiento reducido. Arranca oculto desde el HTML para que no parpadee sobre el hero al cargar; sin JS no aparece en mobile (los enlaces de WhatsApp del hero y de Contacto siguen ahí).

### Etapa 3: About mobile

- **Objetivo**: About a 390 px se ve como el teléfono "2 · About" del boceto: portada con foto a todo el ancho y título encima, tags en una fila deslizable y pasos desplegables.
- **Leer antes**: D1, D2 y D5; el boceto; `src/components/sections/About/About.astro` y `About.css`; `src/scripts/motion/about.ts` (por el `data-reveal`/`data-parallax` de la foto); `src/components/ui/SectionTitle/`; la skill `landing-design`. Una idea para superponer el título sin duplicar HTML: debajo de 40rem, `display: contents` en `.about__content` y `.about__intro`, y ubicar foto y `SectionTitle` en la misma celda de la grilla con `grid-area`. Confirmarla midiendo antes de adoptarla.
- **Archivos**: `About.astro`, `About.css`, un script para los desplegables (en `src/scripts/`, o sumado a uno existente si corresponde) y el test que cubra abrir y cerrar un paso en `tests/e2e/interactions.spec.ts`.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npx playwright test interactions.spec viewport-fit.spec accessibility.spec`. Capturas a 390 px, en claro y oscuro, al lado del boceto. Escritorio a 1366 × 768 sin cambios (pasos abiertos y sin botones visibles).
- **Modelo sugerido**: Opus (composición y accesibilidad del acordeón).
- **Estado**: Implementada. Se adoptó la idea de `display: contents` en `.about__content` y `.about__intro`: foto y `SectionTitle` (clase `about__title`) comparten la celda `1 / 1` y el título se alinea abajo. La foto mide 53 svh, sangra con `margin-inline: calc(50% - 50vw)` (la sección y el `Container` suman dos gutters), sin radio, y se funde con `mask-image` del 40 % al 100 %. Debajo de 40rem se oculta la raya de debajo del título, que el boceto no tiene. Los tags usan el mismo sangrado. Cada paso es `h3 > button` con número, título y signo `+`/`–`; `src/scripts/about-steps.ts` maneja `aria-expanded` y `hidden` en mobile (el primero abierto), y en escritorio deja el botón `disabled` con `role="none"` y sin `aria-*`, así queda solo el encabezado y los textos abiertos. Sin JS se ven todos abiertos. En escritorio el número pasó a posición absoluta, sin cambio visual. El test de desborde de About en `layout.spec.ts` ahora ignora lo que recorta un contenedor con `overflow` (el carril de tags y la foto). A 390 × 844 About mide 1311 px (antes 1639).

### Etapa 4: Contacto mobile

- **Objetivo**: Contacto a 390 px se ve como el teléfono "3 · Contacto" del boceto: descripción completa, carril de opciones arriba del chat y chat que ocupa el resto de la pantalla.
- **Leer antes**: D1, D2 y D6; el boceto; `src/components/sections/Cta/` (`Cta.astro`, `Cta.css`, `CtaPrompts.*`, `cta-prompts.ts`, `CtaChat.*`); `src/components/ui/SectionTitle/SectionTitle.css` (por la descripción cortada); la skill `landing-design`.
- **Archivos**: `Cta.css`, `CtaPrompts.astro`, `CtaPrompts.css` y `cta-prompts.ts` (la línea de progreso), y `CtaChat.css`. Ajustar `tests/e2e/interactions.spec.ts` si cubre los chips.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npx playwright test interactions.spec viewport-fit.spec conversions.spec`. Capturas a 390 × 844 y 375 × 667, con el carril al inicio y deslizado hasta el final, al lado del boceto. Medir que la sección entra en `100svh` menos el header en mobile. Escritorio sin cambios.
- **Modelo sugerido**: Opus (composición y alto a pantalla completa).
- **Estado**: Implementada. La descripción ya salía completa (4 líneas a 390 px); no había nada cortado en `SectionTitle`. El carril sangra con unidades `cqi` (`.cta-prompts` es contenedor) para que el padding, el `scroll-padding` del snap y el texto queden alineados; la línea de progreso y los degradés se manejan con `--cta-prompts-size`, `--cta-prompts-position`, `data-scrolled` y `data-at-end` desde `cta-prompts.ts`. Medido: 772 px de 772 a 390 × 844 (test nuevo en `viewport-fit.spec.ts`). A 375 × 667 mide 738 px de 595: con los textos completos (D2) no entra; el chat queda abajo y se llega con scroll.

## Retoques

- La caption del chat dice "Good hair start with a little conversation" en `page.ts`; en el boceto figura "starts". Preguntarle a Camila si se corrige.
