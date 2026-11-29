# Galería mosaico

Alcance: **plantilla** (variante nueva `mosaic`, ampliación nueva, se elimina `portfolio`) más **cliente** (`src/content/page.ts` de Saint Aure).

Referencia visual: opción **B2 «Mosaico · etiqueta flotante»** del artifact de propuestas (https://claude.ai/artifact/4Fv95fx8uApuDEiBhD5Umr). Su fuente editable está en el scratchpad de la sesión que lo generó (`galeria-propuestas.html`); si ya no existe, abrir el artifact con la tool Artifact (`action: "read"`) y leer las secciones `.v2`, `.lb*` y `openLb/showLb` del script. Se implementa tal cual, sin rediseñar.

## Decisiones

- **D1**: Variante nueva `mosaic` en `Gallery` (`src/types/gallery.ts`, `Gallery.astro`, `Gallery.css`). Reemplaza a `portfolio`: se eliminan la variante, `src/scripts/motion/gallery.ts` (GSAP con `pin`), su registro en `motion/index.ts`, el CSS `is-horizontal`, la barra de progreso y el test de `motion.spec.ts` que la cubre. Motivo: la galería fijada bloquea el scroll y Camila no la quiere. Las variantes `grid` y `masonry` se mantienen.
- **D2**: Son **5 fotos en total** (decisión de Camila). Salen de `page.ts` las otras 7 y la ampliación recorre solo esas 5. Fotos y orden del mosaico: `balayage.webp`, `peinado.webp`, `ojo-de-tigre.webp`, `corte-02.webp`, `balayage-02.webp`.
- **D3**: Disposición (B2): grilla `1.25fr 1fr 1fr 1fr` × 2 filas. Foto 1 ocupa las dos filas de la col. 1; fotos 2 y 3 apilan en la col. 2; foto 4 ocupa las dos filas de la col. 3; foto 5 va arriba en la col. 4 y el recuadro de Instagram abajo en la col. 4. En ≤700 px: 2 columnas, foto 1 y foto 4 a todo el ancho.
- **D4**: Etiqueta flotante: recuadro abajo a la izquierda sobre la foto, con fondo casi opaco que sigue el tema (`--cap-bg` oscuro `rgba(13,11,9,.9)`, claro `rgba(250,246,238,.94)`), borde fino, radio 3 px, sombra suave. Dos líneas: especialidad (mayúsculas chicas, dorado) y nombre del trabajo (Playfair). Los colores se resuelven con los tokens existentes (`--color-background`, `--color-accent-text`, `--color-text-primary`, `--color-accent-border`) con `color-mix` para la opacidad; no se hardcodean hex.
- **D5**: Contenido de las etiquetas: `GalleryItem` gana `category?: string` (la especialidad) y se usa `title` para el nombre. Textos de Saint Aure: Balayage / «Balayage rubio con ondas»; Peinado / «Recogido con ondas sueltas»; Color / «Ojo de tigre»; Corte / «Corte en capas y ondas largas»; Balayage / «Balayage dorado». Camila debe confirmar que coincidan con cada foto.
- **D6**: Hover del mosaico: la foto crece `scale(1.045)` en 1.1 s con `cubic-bezier(.16,1,.3,1)` dentro de su caja con `overflow:hidden`, solo con `(hover:hover) and (pointer:fine)` y respetando `prefers-reduced-motion`.
- **D7**: **Cursor**: `cursor: pointer` (la manito de seleccionar) sobre cada foto. Nunca `zoom-in` ni el signo más. En la ampliación el cursor del sistema queda visible; la lupa lo acompaña con un desplazamiento y no usa `cursor: none`. Si Camila lo ve raro, va a Retoques.
- **D8**: Ampliación (la misma del artifact): `<dialog>` a pantalla completa con fondo de la foto desenfocado y oscurecido, marco dorado desplazado `.9rem`, información a la derecha (especialidad, título serif, contador `01 / 05`, segmentos como Servicios, flechas anterior/siguiente, botón «Cerrar»), animación de entrada escalonada, navegación con teclado (flechas, Esc) y swipe táctil. Lupa circular de 9 rem (zoom ×2.4) que sigue al mouse sobre la imagen, solo con puntero fino. En ≤700 px la información pasa debajo de la foto. Se reutiliza `dialog` nativo y `src/scripts/lightbox.ts` (se reescribe, no se duplica). Colores fijos oscuros (`#0a0807` y compañía) porque la ampliación es siempre oscura; los dorados salen de `--color-accent-*`.
- **D9**: Recuadro de Instagram: es el sexto elemento de la grilla, un `<a>` con ícono, «Ver más en Instagram →» y debajo `@saintaure.ros`, hacia https://www.instagram.com/saintaure.ros/?hl=es con `target="_blank" rel="noopener noreferrer"`. Se resuelve con el `action` existente de `Gallery` (label y `href`) más un campo `handle?: string`. Hay que revisar si `src/utils/` ya tiene un ícono de Instagram; si no, se agrega a `src/icons/`. No se muestra el título «16 años de trabajos».
- **D10**: **Alto de pantalla**: igual que Hero, Services y About, la sección ocupa `min-block-size: 100svh`, en columna flex, con padding vertical `clamp(1rem,2.5svh,2rem)`. El título y la descripción van arriba y el mosaico toma el alto restante (`flex:1; min-block-size:0`). Debe entrar en una pantalla de 1280×720 y de 1920×1080 sin scroll interno. En mobile la sección crece con el contenido (como Services en ≤70 rem).
- **D11**: Sin movimiento de scroll ni `pin`. La entrada de la sección usa solo el revelado común del sitio (`data-reveal` o equivalente que ya exista). Cero JS para el mosaico; el script solo sirve a la ampliación.
- **D12**: Posición en la página: ya quedó hecha, `stats` está antes de `gallery` en `page.ts`.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/galeria-mosaico.md <número>`.

### Etapa 1: Variante mosaic estática

- **Objetivo**: la sección Galería se ve como el B2 (mosaico, etiquetas flotantes, hover, recuadro de Instagram), ocupa una pantalla y funciona en claro y oscuro. Todavía sin ampliación: las fotos son enlaces a la imagen grande.
- **Leer antes**: D1 a D7, D9 a D12; skills `implementar-seccion` y `landing-design`; `src/types/gallery.ts`, `src/components/sections/Gallery/Gallery.astro` y `Gallery.css`, `src/components/sections/Services/Services.css` (patrón de alto de pantalla); `src/dev/catalog.ts`.
- **Archivos**: `src/types/gallery.ts` (variante `mosaic`, `category`, `handle`), `Gallery.astro`, `Gallery.css`, `src/dev/catalog.ts`, `src/content/page.ts` (variante `mosaic`, 5 imágenes con `category` y `title`, `action` de Instagram con `handle`, sacar `description` y el título viejo según D9), ícono de Instagram si falta.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`. Catálogo `/dev/components` y la página real a 375 y 1280 px, y también 1920×1080, en claro y oscuro. Medir que la sección mide ≤ `100svh` en desktop y mirar las capturas. Contraste de las etiquetas en ambos temas (`npm run check:contrast` si se tocaron tokens).
- **Modelo sugerido**: Opus (diseño visual fiel a un boceto).
- **Estado**: Implementada. Notas: `Gallery.astro` pasó a tener su propia `<section>` (ya no usa `SectionShell`) y el recuadro de Instagram usa el ícono `arrow-right` en vez del glifo «→». El nombre del handle usa `--text-body`. Las variantes `grid`/`masonry` siguen; `portfolio` sigue hasta la etapa 3.

### Etapa 2: Ampliación con lupa

- **Objetivo**: al hacer click en una foto se abre la ampliación del artifact (marco dorado, información, segmentos, flechas, lupa con zoom al pasar el mouse) con cursor de manito en las fotos.
- **Leer antes**: D6 a D8; skill `landing-motion` (reduced-motion y CSP); `src/scripts/lightbox.ts`, `Gallery.astro` y `Gallery.css` (como quedaron en la etapa 1), `src/types/gallery.ts`; `docs/architecture/overview.md` solo si hay que tocar CSP (el script es un módulo propio, no debería).
- **Archivos**: `src/scripts/lightbox.ts` (reescrito), `Gallery.astro` (markup del `dialog`), `Gallery.css` (estilos `lightbox__*`), `GalleryLabels` en `src/types/gallery.ts` y `src/config/site.ts` si hace falta una etiqueta nueva (por ejemplo «Ver trabajo»).
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`. Probar en el navegador a 375 y 1280 px, claro y oscuro: abrir, flechas, teclado, Esc, foco que vuelve a la miniatura, swipe, lupa solo con mouse, y que no aparezca el signo más en ningún lado. `npm run test:e2e -- interactions` (el test existente de lightbox debe seguir pasando; ajustar selectores si cambian).
- **Modelo sugerido**: Opus.
- **Estado**: Implementada. Notas: `GalleryLabels` ganó `view` («Ver») para el `aria-label` de los segmentos. El dorado de la ampliación sale de `--color-brand-300` (igual en ambos temas). La lupa se posiciona con un desplazamiento de 18 px respecto del cursor y solo se muestra con `(hover:hover) and (pointer:fine)`. Verificado con capturas a 1280×720 y 390 px y `interactions.spec`; falta una pasada manual en tema claro y con swipe real.

### Etapa 3: Limpieza de portfolio y tests

- **Objetivo**: no queda rastro de la galería fijada con GSAP y los tests cubren la variante nueva.
- **Leer antes**: D1; `src/scripts/motion/index.ts`, `src/scripts/motion/gallery.ts`, `tests/e2e/motion.spec.ts` (alrededor de la línea 107), `tests/e2e/interactions.spec.ts`; `README.md` (tabla de componentes) y `docs/architecture/overview.md` (líneas ~122 y ~135).
- **Archivos**: borrar `src/scripts/motion/gallery.ts`; `src/scripts/motion/index.ts`; `Gallery.css` y `Gallery.astro` (restos de `portfolio`/`is-horizontal`/progreso); `tests/e2e/motion.spec.ts`; `tests/e2e/interactions.spec.ts` (test del mosaico: hay 5 fotos + enlace a Instagram con `href` y `rel` correctos); `src/dev/catalog.ts`; `README.md` y `docs/architecture/overview.md` (variante `mosaic`, fin de `portfolio`); skills `landing-*` solo si mencionan la galería fijada.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npm run test:e2e` completo. Revisar a mano que el scroll de toda la página corre libre de Stats a CTA.
- **Modelo sugerido**: Sonnet (borrado y tests siguiendo patrones existentes).
- **Estado**: Pendiente.

## Retoques

Ajustes chicos que aparecen durante las etapas y se aplican juntos al final.

- (vacío)
