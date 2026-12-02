# Rendimiento de carga

Alcance: plantilla (afecta a todos los clientes), salvo la etapa 1 que es medición.

## Investigación

Medido con `npm run build` el 2026-12-01. Lighthouse sobre `saint-aure.netlify.app` da Performance 100 y Best Practices 92, con "Improve image delivery" estimado en 529 KiB, "Forced reflow", "Network dependency tree" y "Render-blocking requests".

Hallazgos:

1. **El HTML ya es estático y llega entero de una vez.** No hay contenido que se cargue después por JS, así que un skeleton no acorta nada: solo agregaría una capa que hay que quitar. Lo que sí se puede hacer es que lo pesado (imágenes, JS de movimiento) no compita con lo que se ve primero.
2. **Las imágenes ya cargan de a partes.** Todo lo de debajo del hero usa `loading="lazy"` y las que van en `Media` tienen fondo de color mientras cargan (`media--placeholder`). Eso es lo que un skeleton intentaría lograr. Solo el hero va con `eager` y `fetchpriority="high"`.
3. **Las imágenes pesan de más.** En `dist/_astro/` hay variantes de hasta 257 KB en la galería (`balayage-beige` a 1284 px) y 197 KB en el hero (1132 px de ancho para un slot de 45vw). `Media.astro` agrega siempre el ancho original como último `srcset`, y la galería usa `sizes` de 33vw: un slot de unos 430 px en escritorio no necesita 1284 px. Además, los originales sin procesar (`balayage-beige` 544 KB, `balayage-caramel` 374 KB, `half-up-glam` 285 KB) se emiten en `dist/` porque el lightbox los usa como `href` de pantalla completa; solo se piden al abrir una foto.
4. **GSAP pesa 123 KB sin comprimir** (`BaseLayout.astro_astro_type_script_index_0_lang.*.js`, importado por `src/scripts/motion/`). Es el JS más grande de la página y se carga con la home.
5. **CSS bloqueante**: dos hojas (`BaseLayout.*.css` e `index.*.css`, unos 63 KB la segunda) como `<link rel="stylesheet">` en el `head`.
6. **Árbol de dependencias de red**: las fuentes (`/fonts/*.woff2`) se descubren recién cuando el CSS las pide. No hay `preload`. `font-display: swap` evita texto invisible pero hay un cambio de fuente visible.
7. **Forced reflow**: lecturas de layout en `src/scripts/lightbox.ts` (línea 124, `stage.offsetWidth`, y `getBoundingClientRect` en 238) y `src/scripts/carousel.ts` (líneas 15 a 17). Los de `carousel.ts` corren al cargar. Falta confirmar con una traza cuáles pesan.

Conclusión: en lugar de skeletons, conviene reducir bytes y diferir lo no crítico. Skeletons solo valdrían para el lightbox, donde la imagen grande tarda en llegar, y ahí alcanza con un fondo y una transición de opacidad.

## Línea base

Medida el 2026-12-01 con Lighthouse CLI 13 (móvil, throttling por defecto, Chrome headless incógnito, solo Performance) sobre `saint-aure.netlify.app`, tres corridas. Los números son más duros que el 100 de escritorio de la investigación, y sirven para comparar solo si se repite el mismo método (`npx lighthouse https://saint-aure.netlify.app --only-categories=performance --chrome-flags="--headless=new --incognito"`).

| Corrida | Perf | FCP   | LCP   | TBT     | CLS   | Speed Index |
| ------- | ---- | ----- | ----- | ------- | ----- | ----------- |
| 1       | 61   | 1,7 s | 2,8 s | 4430 ms | 0,005 | 5,0 s       |
| 2       | 66   | 1,4 s | 2,5 s | 3290 ms | 0,005 | 3,8 s       |
| 3       | 67   | 1,3 s | 2,5 s | 2810 ms | 0,005 | 3,6 s       |

Peso total 839 KiB y 21 requests en las tres. TBT varía mucho entre corridas (la máquina local influye): comparar contra el rango 2800 a 4400 ms, no contra un valor.

Forced reflow (corrida 2): casi todo es un solo script, el inline de `src/components/sections/Hero/hero-dust.ts` con **143 ms**, por las lecturas de `getComputedStyle(canvas)` (línea 49) y `area.clientWidth`/`clientHeight` (líneas 59, 140 y 141) justo después de escribir estilos. Los de GSAP suman unos 5 ms, `scroll-progress` 2 ms. Los de `carousel.ts` y `lightbox.ts` que sospechaba la investigación no pesan. La etapa 4 debe apuntar a `hero-dust.ts`.

## Decisiones

- **D1**: no se agregan skeletons a las secciones. Se mantiene el fondo `media--placeholder` y el `loading="lazy"`.
- **D2**: la meta de las imágenes es que ninguna variante pedida por un slot supere en más del doble su ancho en CSS, y que las de la galería en móvil queden por debajo de unos 60 KB.
- **D3**: se mantiene GSAP (la skill `landing-motion` ya lo contempla como decisión de arquitectura), pero se carga después del primer render con un `import()` dinámico en idle. El contenido nunca depende de que cargue: `motion-init.js` ya deja todo visible sin JS.
- **D4**: las fuentes se precargan solo en los pesos de la página inicial (un `preload` por familia, `crossorigin`). Las rutas salen de `site.appearance.typography.fonts` para que sirva a cualquier cliente.
- **D5**: `inlineStylesheets: "always"` de Astro queda como prueba opcional. Hay que comprobar que no rompa los hashes de la CSP (`styleDirective`). Si los rompe, se descarta. Probado en la etapa 3: no los rompe y se adoptó.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/rendimiento-carga.md <número>`.

### Etapa 1: Línea base

- **Objetivo**: números antes y después, guardados en este plan, para saber qué mejoró.
- **Leer antes**: la sección Investigación. Nada más.
- **Archivos**: este plan (se anotan los resultados).
- **Verificación**: Lighthouse móvil en modo incógnito sobre `saint-aure.netlify.app` tres veces, anotando LCP, TBT, CLS, peso total y cantidad de requests. Una traza en la pestaña Performance para ver qué dispara los forced reflow (resuelto con el audit de forced reflow de Lighthouse).
- **Modelo sugerido**: Sonnet.
- **Estado**: Implementada.

### Etapa 2: Imágenes

- **Objetivo**: las imágenes pedidas por la página pesan bastante menos sin perder calidad visible.
- **Leer antes**: D2, `src/components/ui/Media/Media.astro`, `src/utils/image-sizes.ts`, `src/components/sections/Hero/HeroPhoto.astro`, `src/components/sections/Gallery/Gallery.astro` y la función `fullSource`, skill `landing-design` solo si cambia algo visible.
- **Archivos**: `Media.astro` (no agregar siempre el ancho original; tope por `sizes`), `image-sizes.ts`, los `widths` del hero en `page.ts` y `quality` en las llamadas a `Image`. Opcional: convertir los originales de `src/assets/images/gallery/` a un máximo de 1600 px.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, comparar el peso de `dist/_astro/` con la línea base. Mirar la landing a 375 y 1280 px en ambos temas para confirmar que no se ve pixelada. `npm run test:e2e` del spec del lightbox.
- **Modelo sugerido**: Opus (toca un componente compartido y decide calidad visual).
- **Estado**: Implementada.
- **Cómo quedó**:
  - `image-sizes.ts` reemplaza `imageSizes` por `imageSlots`: cada slot junta `sizes` y `maxWidth` (`ImageSlot`). `slotWidths(slot, original)` arma los anchos de `imageWidths` (320 a 2000) hasta `min(maxWidth, original)`. Calidad por defecto `imageQuality = 72` (ahorra un 20 % sin diferencia visible en estas fotos).
  - `Media` y `HeroPhoto` reciben el slot en el prop `fit` (no `slot`, que choca con el atributo HTML global). Los `widths` del hero estaban en `Hero.astro`, no en `page.ts`; ahora usa `imageSlots.hero`.
  - Slots nuevos medidos en el navegador (incluido el recorte de `object-fit: cover`): `hero`, `about`, `services`, `mosaic` (galería mosaico, tope 640 px) y `logo`. Los `sizes` anteriores declaraban 80vw en el hero móvil (ocupa 62vw), 34rem en About escritorio (ocupa 22vw) y 100vw en la galería móvil.
  - El lightbox ya no usa el original sin procesar: `fullSource` genera con `getImage` una versión de hasta `fullImageWidth` (1600) a `fullImageQuality` (80). Los originales dejaron de emitirse en `dist/` (el de 544 KB ya no está), así que no hizo falta convertirlos.
  - Límite de D2: en teléfonos con DPR 3 el navegador puede pedir hasta unas 3,5 veces el ancho CSS (el hero pide 800 px para 225 px); sin `<picture>` no se puede evitar y se acepta. En tablet (800 px, DPR 2) las celdas altas del mosaico quedan a ~1x por el tope de 640 px. Las fotos de la galería pesan 12 a 67 KB en móvil (`balayage-beige` es la de 67 KB).
- **Resultado** (bytes de imagen pedidos por la home con todas las lazy cargadas, build local): 412 px @1,75 (perfil de Lighthouse) 1008 → 557 KB, hero 106 → 39 KB; 375 px @3 1359 → 748 KB; 1280 px @1 809 → 413 KB; 1280 px @2 1359 → 804 KB. `dist/_astro` 4,86 → 3,77 MB.

### Etapa 3: Fuentes y CSS

- **Objetivo**: el texto se ve con la fuente final desde el primer render y desaparece la cadena CSS → fuente.
- **Leer antes**: D4 y D5, `src/utils/appearance.ts`, `BaseLayout.astro`, `astro.config.mjs` (CSP).
- **Archivos**: `BaseLayout.astro` (o un helper en `appearance.ts` que devuelva las rutas a precargar), y `astro.config.mjs` si se prueba D5.
- **Verificación**: `npm run build`, `npm run test:e2e` completo (la CSP no debe romper), Lighthouse con la comparación contra la línea base y la consola sin errores de CSP.
- **Modelo sugerido**: Opus (CSP y presets de tipografía).
- **Estado**: Implementada.
- **Cómo quedó**:
  - `getFontPreloads(fonts)` en `appearance.ts` devuelve, por familia, el `src` de la primera fuente de estilo normal (sin repetir archivos). `BaseLayout` emite un `<link rel="preload" as="font" type="font/woff2" crossorigin>` por cada uno, justo después del viewport. Con las fuentes variables de Saint Aure son dos archivos.
  - D5 se adoptó: `build.inlineStylesheets: "always"` no rompe la CSP, porque Astro suma solo los hashes de cada `<style>` que incrusta a `style-src`. Ya no hay ningún `<link rel="stylesheet">`. Costo: el CSS (unos 63 KB sin comprimir) va dentro de cada HTML y no se cachea entre páginas; se acepta porque la landing es una sola página.
  - `npm run test:e2e` usa el puerto 4399 con `reuseExistingServer`: si otro proyecto tiene un `astro dev` ahí, los tests corren contra ese sitio y fallan en masa ("My Website"). Liberar el puerto o correr con otra config.
- **Resultado** (Lighthouse móvil sobre `astro preview` local, tres corridas, no comparable 1:1 con la línea base de Netlify): Perf 69 a 70, Best Practices 100, FCP 0,9 s, LCP 2,7 s, TBT 1570 a 1720 ms, CLS 0, Speed Index 2,9 s, 546 KiB y 18 requests. Render-blocking aprobado sin elementos, consola sin errores, y el árbol de dependencias ya no tiene CSS ni fuentes: solo quedan los módulos JS (etapa 4).

### Etapa 4: JS de movimiento y reflows

- **Objetivo**: GSAP deja de competir con el primer render y los forced reflow desaparecen o bajan.
- **Leer antes**: D3, skill `landing-motion`, `src/scripts/motion/index.ts`, `helpers.ts`, `src/scripts/carousel.ts`, `src/scripts/lightbox.ts`, `src/scripts/inline/motion-init.js`.
- **Archivos**: los scripts nombrados, y el hash de la CSP en `astro.config.mjs` si cambia algún script inline.
- **Verificación**: `npm run check`, `npm run lint`, `npm run build`, `npm run test:e2e` completo, y a mano en el navegador: con la red lenta (Slow 4G) la home se ve completa antes de que corra el movimiento y sin saltos. Comparar TBT y los forced reflow con la línea base. Revisar con `prefers-reduced-motion`.
- **Modelo sugerido**: Opus.
- **Estado**: Implementada.
- **Cómo quedó**:
  - `BaseLayout` ya no importa `@/scripts/motion` sino `@/scripts/motion/load.ts` (1,9 KB), que en `requestIdleCallback` (tope 1200 ms) hace `import("./index")` solo si `html` sigue con `has-motion`. GSAP quedó en su propio chunk (`motion.*.js`, 123 KB) y no se precarga. Con movimiento reducido no se descarga.
  - `motion-init.js` marca `data-motion-late` cuando vence su respaldo de 3 s. Si GSAP llega después, `motion/index.ts` no arranca: así no vuelve a ocultar títulos y cifras que ya se veían (antes pasaba y era un salto). Consecuencia aceptada: en redes lentas (Slow 4G, GSAP llega a los 3,7 a 4,3 s) la home queda sin movimiento y completa.
  - `hero-dust.ts` ya no mide al ejecutarse: el primer `readColor` y las medidas salen del callback del `ResizeObserver`, con el layout ya calculado. `carousel.ts` y `lightbox.ts` no se tocaron (la línea base mostró que no pesan).
- **Resultado** (Lighthouse móvil sobre `astro preview` local, misma sesión): el commit anterior dio TBT 5160 y 5500 ms; con la etapa 4, 3940 a 4390 ms (unos 1100 ms menos), LCP 2,1 a 2,8 s, CLS 0, 547 KiB y 19 requests. La tarea larga del HTML inline (la de `hero-dust`) bajó de unos 580 ms a 54 ms, y los forced reflow quedan en `scroll-progress` con 2 a 3 ms. Los números absolutos son peores que en la etapa 3 porque la máquina estaba más cargada: en ambas mediciones aparece una tarea larga "Unattributable" de 4 a 4,5 s que no es de ningún script. Para la etapa 5: medir sobre Netlify y, si esa tarea sigue, mirar la traza (pintado o decodificación).

### Etapa 5: Medición final y cierre

- **Objetivo**: confirmar la mejora con números y cerrar el plan.
- **Leer antes**: la línea base de la etapa 1.
- **Archivos**: este plan y `docs/architecture/overview.md` (decisiones D2 a D5 que queden vigentes).
- **Verificación**: `npm run build`, `npm run test:e2e` completo, `npm run check:launch`, Lighthouse móvil tres veces comparado con la línea base.
- **Modelo sugerido**: Sonnet.
- **Estado**: Pendiente.

## Retoques

Ajustes chicos que aparecen durante las etapas y se aplican juntos al final.
