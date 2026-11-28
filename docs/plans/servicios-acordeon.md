# Servicios: acordeón (opción E3)

Alcance: **plantilla y cliente** (este repositorio es solo de Saint Aure; los componentes se adaptan en su lugar, ver skill `implementar-seccion`).

Boceto aprobado: mockup E3 «Acordeón» del artifact `https://claude.ai/artifact/4KgPzSjWD9WwFCcZLswwpu` (se lee con la herramienta Artifact, `action: read`, y se mira solo la sección `#e3`, su CSS `.acc`, `.ac`, `.accnav`, `.sg` y el JS `acc()`). El cliente eligió E3. Es la especificación visual: fuentes, colores, tamaños, movimientos, flechas, segmentos y hover tal cual están.

## Decisiones

- **D1 — Un solo componente `Services`.** Se borran las variantes `grid`, `list`, `featured` y `catalog`: queda una sola vista, el acordeón. Desaparecen `ServiceCard.astro`, `ServiceCatalog.astro`, `ServiceCatalog.css` y el `Services.css` viejo (si nada más lo usa; comprobar con `grep` antes). El resultado es `Services.astro` + `Services.css` con el acordeón dentro, sin subcomponentes de un solo uso.
- **D2 — Contrato mínimo.** `Services` pierde `variant`, `description` y `action`. `Service` queda con: `title`, `description`, `image` (la foto, con `width` y `height`), `category`, `specs` (duración y modalidad), `includes`, `price`. Se borran `visual` (el icono no se usa), `label`, `featured`, `availabilityBadges`, `footnote` y `action`. `Price` y `ServiceLabels` los usa `Pricing`: no se tocan salvo lo que sobre en `ServiceLabels` (`featured`) si `grep` confirma que nadie lo lee, y se suma la etiqueta nueva de D6.
- **D3 — Contenido tomado del mockup, marcado a confirmar.** `category` («Bridal», «Color», «Gala», «Tono & brillo», «Textura»), `includes` («Prueba previa», «Diagnóstico previo», «Recogidos y ondas», «Diagnóstico de tono», «Control de frizz») y las modalidades son ejemplos que el profesional todavía no confirmó. Se cargan en `page.ts` y se anotan en el README del cliente como pendientes. No se inventan datos nuevos.
- **D4 — Duración pendiente.** Balayage y Colorimetría no tienen duración. La spec admite `value` ausente y el componente muestra «A confirmar» con el estilo atenuado del mockup, con el texto en `ServiceLabels` (no en el componente).
- **D5 — Reutilizar lo que ya existe.** WhatsApp: `ActionButton` con la acción de WhatsApp y el mensaje `Hola, quiero consultar por {title}.` (un solo ícono de WhatsApp, regla 8 de la skill). Íconos: `Icon` (`clock`, `map-pin`, `check`, `arrow-left`, `arrow-right`; verificar nombres en `src/icons/index.ts`). Fotos: `Media`. Precio: `formatPrice`. Encabezado: `SectionShell`. Colores, radios, tipografías y tiempos salen de tokens (`--color-*`, `--radius-md`, `--font-heading`, `--ease-*`, `--duration-*`); el hex suelto del mockup (por ejemplo `#f5e5d0` de la etiqueta vertical) se reemplaza por el token equivalente (`--color-text-on-overlay`) comprobando que el tono se vea igual. Para las duraciones propias del acordeón (900 ms, 220 ms de intención) se agregan tokens si no existen, no números sueltos en el CSS.
- **D6 — Una sola etiqueta nueva.** `ServiceLabels` suma el texto «A confirmar» (D4) y conserva `previous` y `next` (flechas). Los nombres accesibles de los segmentos («Ver {title}») salen de una etiqueta también, no del componente.
- **D7 — Comportamiento idéntico al mockup.** Click en una foto la abre. Hover abre con intención de 220 ms solo con ancho mayor a 1120 px. Segmentos centrados y flechas a la derecha debajo del acordeón (las flechas se mantienen donde están). Transición de 0,9 s con la curva del mockup. Foto y panel de texto se reparten el ancho de la tarjeta sin superponerse (el panel de texto es opaco y el contenido aparece con retraso). Tablet (≤ 70 rem): columna, ítem abierto de 28 rem, foto 42 % y texto 58 %. Teléfono (≤ 40 rem): ítem abierto de 50 rem, foto de 22 rem arriba y texto debajo.
- **D8 — Accesibilidad.** El primer ítem sale abierto del servidor (se ve sin JS). Cada foto es un `button` con `aria-expanded` y `aria-controls`; el panel cerrado va `inert`. Los segmentos son botones con `aria-pressed`. Teclado: Tab llega a cada foto, Enter/Espacio abre, ← → mueven entre ítems si el foco está en un segmento. `prefers-reduced-motion`: sin transiciones. Foco visible con el anillo del tema.
- **D9 — Entra en una pantalla.** Regla 2 de la skill: alto de la sección ≤ `100svh` − alto del header a 1366×768, 1440×900 y 1920×1080, en claro y oscuro. Si no entra, se ajusta el alto del acordeón (`--h`) y el relleno vertical con la escala compartida, no los tamaños de texto ni `overflow: hidden`. En móvil puede ser más alta que la pantalla pero sin desbordar.
- **D10 — Sin comentarios en el código.** Ni en los archivos nuevos ni en los que se tocan: se borran los comentarios que haya en `Services.astro`, `Services.css`, el script, los tipos tocados y los tests de esta sección. Sin banderas «por si acaso» ni helpers de un solo uso (reglas 4 y 6 de la skill).
- **D11 — Movimiento de entrada.** El mockup no tiene entrada escalonada de tarjetas. Se borra `src/scripts/motion/services.ts` (y su llamada en `motion/index.ts`) junto con el estado inicial `has-motion` del CSS viejo; la sección conserva el revelado común de `SectionShell` si lo hay. Ajustar `tests/e2e/motion.spec.ts`, que hoy nombra `.service-catalog__cards > li`.
- **D12 — Nombres.** Clases con el prefijo del componente (`services__item`, `services__panel`, `services__nav`), no los del mockup (`ac`, `dti`). El script va en `src/scripts/services.ts` (reemplaza a `service-catalog.ts`) y se empaqueta con Astro (sin hash de CSP).

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/servicios-acordeon.md <número>`.

### Etapa 1: Acordeón completo y limpieza

- **Objetivo**: la home muestra Especialidades como el mockup E3, con hover, clic, segmentos, flechas y las tres adaptaciones (escritorio, tablet, teléfono), en claro y oscuro, entrando en una pantalla; sin rastros de las variantes y componentes anteriores. `npm run build` pasa.
- **Leer antes**: D1 a D12 de este plan; la skill `implementar-seccion` (completa) y `landing-motion`; el artifact del boceto (sección `#e3`); `src/types/services.ts`, `src/types/site.ts` y la parte de labels de `src/config/site.ts`; `src/components/sections/Services/*`, `src/scripts/service-catalog.ts`, `src/scripts/motion/services.ts` y `motion/index.ts`; `src/components/sections/PageSections.astro` y `src/types/section.ts` (cómo se despacha la sección); `src/components/sections/Pricing/Pricing.astro` y `src/utils/price.ts` (para no romper lo compartido); `src/content/page.ts` (bloque `services` y la sección `type: "services"`); `src/dev/catalog.ts`; `src/icons/index.ts`.
- **Archivos**:
  - `src/types/services.ts`, `src/types/site.ts` (solo labels si hace falta), `src/config/site.ts` (etiquetas)
  - `src/components/sections/Services/Services.astro` y `Services.css` (se reescriben); borrar `ServiceCard.astro`, `ServiceCatalog.astro`, `ServiceCatalog.css`
  - `src/scripts/services.ts` (nuevo, reemplaza a `service-catalog.ts`); borrar `src/scripts/service-catalog.ts` y `src/scripts/motion/services.ts`; ajustar `src/scripts/motion/index.ts`
  - `src/content/page.ts` (servicios con los campos de D2 y D3)
  - `src/dev/catalog.ts` (quitar `variants("services", …)` y `catalogServices()`; una sola entrada `services`)
  - Tokens de movimiento en `src/styles/tokens/` solo si D5 lo pide
- **Verificación**:
  - `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`
  - `grep` de `ServiceCard`, `ServiceCatalog`, `service-catalog`, `catalog__cards`, `featured`, `availabilityBadges`, `footnote` en `src/`, `tests/` y `docs/architecture/`: sin resultados fuera de lo que corresponda (Pricing, historia del plan)
  - `npm run dev` y la home: capturas a 1366×768, 1440×900, 1920×1080, 1024, 768 y 390 px, en claro y oscuro, **mirándolas junto al mockup**. Medir con Playwright el alto de `#services` contra `innerHeight` − header y leer el `font-size` calculado del título y del texto.
  - Comparar el movimiento a ojo con el mockup: hover con intención, apertura sin que el texto pise la foto, flechas y segmentos
  - `npm run check:contrast`
- **Modelo sugerido**: Opus (diseño visual fiel a un boceto, movimiento, accesibilidad, contrato).
- **Estado**: Implementada. Desvíos del plan: `Service` usa campos planos `duration`, `modality`, `includes` en lugar de `specs`; `Services` conserva `description` (es el texto de ayuda del boceto) y `ServiceLabels` conserva `featured` (lo lee Pricing). Etiquetas nuevas: `toConfirm`, `view`, `duration`, `modality`, `includes`. Tokens nuevos: `--duration-accordion`, `--duration-intent`, `--ease-accordion`. Quedan para la etapa 2 el spec viejo `service-catalog.spec.ts` (roto) y la documentación.

### Etapa 2: Tests, documentación y cierre

- **Objetivo**: los tests e2e cubren el acordeón nuevo y el contrato de pantalla; la documentación describe un solo `Services`; el plan se cierra.
- **Leer antes**: D8 y D9; `tests/e2e/service-catalog.spec.ts`, `tests/e2e/viewport-fit.spec.ts`, `tests/e2e/motion.spec.ts`, `tests/e2e/fixtures.ts`; `docs/architecture/overview.md` (sección Services y la excepción de `ServiceCatalog`, línea ~275); `README.md` (tabla de componentes y pendientes del cliente); la tabla de secciones de `.claude/skills/implementar-seccion/SKILL.md`.
- **Archivos**:
  - `tests/e2e/service-catalog.spec.ts` → renombrar a `services.spec.ts` y reescribir: primer ítem abierto al cargar, clic abre otro y cierra el anterior (`aria-expanded`), flechas cíclicas, segmentos, teclado, sin desborde a 320, 375, 768, 1024 y 1440 px, panel cerrado `inert`, el CTA de WhatsApp lleva el mensaje del servicio abierto
  - `tests/e2e/viewport-fit.spec.ts` (sumar `{ name: "Services", selector: "#services" }`)
  - `tests/e2e/motion.spec.ts` (quitar la referencia al catálogo viejo)
  - `docs/architecture/overview.md` (Services: un solo componente, contrato de D2, accesibilidad de D8; borrar la excepción de `ServiceCatalog`)
  - `README.md` (tabla de componentes y pendientes del cliente: categoría, «incluye», duraciones y modalidades a confirmar)
  - `.claude/skills/implementar-seccion/SKILL.md` (Services pasa a «Hecha»)
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npx playwright test tests/e2e/services.spec.ts tests/e2e/viewport-fit.spec.ts tests/e2e/motion.spec.ts` (recordar que sirve `dist/`: rehacer la build antes) y después `npm run test:e2e` completo.
- **Modelo sugerido**: Sonnet (sigue el patrón de los specs existentes).
- **Estado**: Pendiente.
- **Cierre del plan**: al terminar, llevar las decisiones a `docs/architecture/overview.md`, borrar este archivo y commitear `docs: close servicios-acordeon plan`.

## Retoques

_Lista vacía._
