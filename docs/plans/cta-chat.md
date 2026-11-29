# CTA con atajos de chat

Alcance: **plantilla** (se reescribe la sección `CallToAction` como `Cta`, con contrato nuevo) más **cliente** (`src/content/page.ts`). Es una sección de la landing: se aplica la skill `implementar-seccion` completa.

Referencia visual: **variante B «Dudas como atajos»** del artifact de propuestas (https://claude.ai/artifact/Y38DcmoWqvF4LbyXQn6Yh7). Su fuente está en el scratchpad de la sesión que lo generó (`cta-variantes.html`); si ya no existe, abrir el artifact con la tool Artifact (`action: "read"`) y leer la sección `#atajos` (clases `.vb`, `.chips`, `.chip`, `.phone`, `.thread`, `.bubble`) y el script del final. Se implementa tal cual, salvo lo que digan las decisiones.

## Decisiones

- **D1**: La variante B reemplaza todo lo que hay hoy. La sección se llama `Cta` (regla 5 de `implementar-seccion`): la carpeta `src/components/sections/CallToAction/` pasa a `src/components/sections/Cta/` con `Cta.astro` y `Cta.css`. Se borran las variantes `simple`, `split` y `badge`, los campos `variant`, `image`, `details`, `secondaryAction`, el tipo `CTADetail`, el CSS de `cta__panel`, `cta__badge`, `cta__detail*`, `cta__image`, el revelado `initCta` de `src/scripts/motion/cta.ts`, el bloque «Foco con Tab sobre panel CTA badge» de `src/dev/UiPrimitives.astro` y `.cta__panel` de `tests/e2e/motion.spec.ts`. Se conserva `initMagnetic` (efecto magnético del botón primario), que pasa a apuntar al botón de enviar.
- **D2**: **Modalidades fuera** (decisión de Camila). No se muestran «Atención Presencial» ni «Servicio a Domicilio»: el domicilio solo aparece en el atajo «¿Venís a Roldán o Baigorria?».
- **D3**: **Logo**: el avatar circular de la cabecera del chat es el mismo logo del header, `site.logo` de `src/config/site.ts` (`/brand/logo.webp`), dibujado con `BrandLogo`. No va otro logo arriba del título ni se usa el placeholder `portrait.svg`. No se agregan las iniciales «SA» del boceto.
- **D4**: **Pantalla completa**: la sección es una pantalla entera en desktop, como Gallery y Services: `min-block-size: 100svh` (menos el header si no va debajo de él, igual que About), en columna con el contenido centrado verticalmente. La composición del boceto: dos columnas `1.15fr 1fr` desde `52rem`, texto y atajos a la izquierda, teléfono a la derecha. Tiene que entrar en 1366×768, 1440×900 y 1920×1080 y se suma a `tests/e2e/viewport-fit.spec.ts`. En mobile se apila (texto arriba, teléfono abajo) y crece con el contenido.
- **D5**: **Un componente y piezas tontas.** `Cta.astro` es la sección: arma el layout, recibe el contenido y pasa props. Las piezas no conocen a Saint Aure ni leen `site.ts`, todo les llega por props, y viven en la misma carpeta (patrón de `Hero/`):
  - `CtaPrompts.astro` + `.css`: grupo de atajos (`role="group"`, `aria-label`), un `<button type="button" aria-pressed>` por atajo con `data-message` y `data-href` (URL de WhatsApp ya armada en el servidor con `getWhatsAppUrl`). El primero arranca presionado.
  - `CtaChat.astro` + `.css`: el teléfono. Cabecera (avatar con `BrandLogo`, nombre, subtítulo), hilo con la burbuja entrante (saludo) y la saliente (mensaje elegido), y el botón de enviar (`ActionButton`/`Button` existente, primario, ícono `whatsapp` por defecto, ancho completo).
  - `CtaBubble.astro` + `.css`: una burbuja, `direction: "in" | "out"`. La usa `CtaChat`.
  - Sin componentes nuevos fuera de la carpeta, sin helpers de un solo uso.
- **D6**: **Contrato nuevo** en `src/types/cta.ts` (solo lo que se usa):

  ```ts
  import type { TitleSegment } from "./hero";

  export interface CtaPrompt {
    label: string; // texto del atajo
    message: string; // mensaje de WhatsApp que arma
  }

  export interface CTA {
    type: "cta";
    eyebrow: string;
    title: TitleSegment[]; // `accent` = itálica dorada («cabello»)
    description: string;
    prompts: CtaPrompt[]; // el primero es el mensaje por defecto
    promptsLabel: string; // aria-label del grupo
    chat: {
      name: string;
      caption: string;
      greeting: string;
      sendLabel: string;
    };
  }
  ```

  El logo no está en el contrato: `PageSections.astro` le pasa `site.logo` a `Cta` (D3). Si `TitleSegment` se usa en dos tipos, puede quedarse en `hero.ts`; moverlo a un archivo compartido solo si `check` o lint lo piden.

- **D7**: **Textos** (los del boceto, tal cual, decisión de Camila):
  - Eyebrow: «Escribime sin vueltas».
  - Título: «¿Tenés algo en mente para tu » + «cabello» (accent) + «?».
  - Descripción: «Contame qué estás buscando y te asesoro sin compromiso para planificar tu próxima cita o evento especial. Elegí por dónde empezar:».
  - `promptsLabel`: «Preguntas frecuentes».
  - Atajos y mensajes:
    1. «¿Me queda un balayage?» → «Hola Aure! Quiero saber si un balayage va con mi tono de cabello.»
    2. «Peinado para mi casamiento» → «Hola Aure! Me caso pronto y quiero consultar por el peinado de novia y la prueba.»
    3. «¿Venís a Roldán o Baigorria?» → «Hola Aure! Estoy en Roldán, ¿podés venir a domicilio?»
    4. «Quiero pasar a rubio» → «Hola Aure! Quiero pasar a total blond, ¿cuántas sesiones necesitaría?»
    5. «Alisado y cuidados» → «Hola Aure! Quería consultar por un alisado y los cuidados después.»
  - Chat: nombre «Saint Aure», subtítulo «Peinados y color · Rosario», saludo «¡Hola! Contame qué tenés en mente y lo vemos juntas ✨», botón «Enviar este mensaje».
  - El `whatsappMessage` genérico de `page.ts` deja de usarse en esta sección (sigue en las demás que lo usen).
- **D8**: **Estilo**: tamaños del titular, eyebrow, texto y botón salen de la escala compartida (`typography.css`, `spacing.css`), los mismos que About y Services; no se copian los `clamp` del boceto. Colores con tokens semánticos: atajos con borde `--color-border-default`, presionado con fondo `color-mix` del dorado al 10 % y texto `--color-accent-text`; burbuja entrante `--color-surface-raised`; saliente `--color-action-primary` con `--color-text-on-primary`; teléfono `--color-background-alt`, borde `--color-border-default`, radio grande y sombra `--shadow-elevated`. La sección sigue el tema del sitio (claro y oscuro) y pasa `check:contrast`.
- **D9**: **Comportamiento** (`src/scripts/cta-prompts.ts`, módulo, sin JS inline): al tocar un atajo se marca `aria-pressed`, la burbuja saliente hace un fundido corto (opacidad, 180 ms) y cambia su texto, y el `href` del botón de enviar pasa al `data-href` del atajo. Sin JS, el botón ya funciona con el primer mensaje. La burbuja saliente tiene `aria-live="polite"`. Con `prefers-reduced-motion` el cambio es instantáneo. El clic en enviar se sigue midiendo como `contact_click` (método `whatsapp`) porque el `href` es de `wa.me`.
- **D10**: **Movimiento de entrada**: solo el revelado común del sitio, si la sección lo usa; nada de `clip-path` ni animaciones propias. El efecto magnético se queda (D1).

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/cta-chat.md <número>`.

### Etapa 1: Sección Cta estática y limpieza

- **Objetivo**: la sección de contacto se ve como la variante B (texto, atajos, teléfono con el logo del header, botón de enviar con el primer mensaje), ocupa una pantalla de desktop en claro y oscuro, y no queda rastro de `CallToAction` ni de sus variantes viejas. Los atajos todavía no cambian el mensaje.
- **Leer antes**: D1 a D8 y D10; skills `implementar-seccion` y `landing-design`; el artifact (sección `#atajos`); `src/types/cta.ts`, `src/types/hero.ts` (`TitleSegment`), `src/components/sections/CallToAction/CallToAction.astro` y `.css`, `src/components/sections/Hero/HeroTitle.astro` (cómo pinta el `accent`), `src/components/layout/BrandLogo/BrandLogo.astro`, `src/utils/action.ts` y `src/utils/whatsapp.ts`, `src/components/sections/PageSections.astro`, `src/scripts/motion/cta.ts` e `index.ts`, `src/dev/catalog.ts`, `src/dev/UiPrimitives.astro` (líneas ~195-215), `src/components/sections/Gallery/Gallery.css` (patrón de alto de pantalla), `tests/e2e/viewport-fit.spec.ts`, `tests/e2e/motion.spec.ts`.
- **Archivos**:
  - Crear `src/components/sections/Cta/Cta.astro`, `Cta.css`, `CtaPrompts.astro`, `CtaPrompts.css`, `CtaChat.astro`, `CtaChat.css`, `CtaBubble.astro`, `CtaBubble.css`.
  - Borrar `src/components/sections/CallToAction/`.
  - `src/types/cta.ts` (D6), `src/components/sections/PageSections.astro` (import de `Cta`, pasarle `site.logo`), `src/content/page.ts` (D7), `src/scripts/motion/cta.ts` y `index.ts` (sacar `initCta`, `initMagnetic` sobre el botón de enviar), `src/dev/catalog.ts` (una sola entrada `cta`), `src/dev/UiPrimitives.astro` (sacar el bloque del panel badge), `tests/e2e/viewport-fit.spec.ts` (sumar `#cta`), `tests/e2e/motion.spec.ts` (sacar `.cta__panel`).
  - Comprobar con `grep -rn "CallToAction\|cta--\|cta__panel\|cta__badge\|cta__detail\|CTADetail\|initCta" src tests` que no queda nada.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run check:contrast`, `npm run build` y `npx playwright test viewport-fit motion conversions`. Capturas de la página real a 1366×768, 1440×900, 1920×1080 y 390 px, en claro y oscuro, mirarlas al lado del boceto y medir el alto (regla 2). Leer el `font-size` calculado del titular y compararlo con el de About.
- **Modelo sugerido**: Opus (diseño fiel a un boceto, contrato nuevo, limpieza amplia).
- **Estado**: Implementada. Notas: el título usa `SectionTitle` con `accent` (mismo eyebrow con filete que Gallery) y, como en Gallery, sin el filete bajo el titular, que el boceto no tiene. `Cta.astro` convierte `title` (segmentos) a `title` + `titleAccent`. El botón de enviar es una acción `whatsapp` (`ActionButton`), así toma el ícono por defecto; `CtaChat` recibe el mensaje, no el `href`. `logo` es opcional en `Cta` porque `site.logo` lo es en la plantilla. `min-block-size: 100svh` solo desde `52rem`; en el test va con `underHeader`, como Services y Gallery. Medido: 768/900/1080 px de alto exactos, titular 42,24/49,5/56 px, igual que About.

### Etapa 2: Atajos interactivos, tests y documentación

- **Objetivo**: tocar un atajo cambia el mensaje del chat y el enlace de WhatsApp; hay un test que lo cubre y la documentación habla de `Cta` y no de `CallToAction`.
- **Leer antes**: D5, D9 y D10; skill `landing-motion` (CSP, reduced-motion); `Cta.astro`, `CtaPrompts.astro`, `CtaChat.astro`, `CtaBubble.astro` como quedaron; cómo se cargan los scripts de sección en `src/components/sections/Hero/Hero.astro` (`hero-pause.ts`); `tests/e2e/interactions.spec.ts` (patrón de test); `README.md` (tabla de componentes) y `docs/architecture/overview.md` (líneas ~185-205 y ~594); la tabla de secciones de `.claude/skills/implementar-seccion/SKILL.md`.
- **Archivos**: crear `src/components/sections/Cta/cta-prompts.ts` (junto al componente, como `hero-pause.ts`) y cargarlo desde `Cta.astro`; `tests/e2e/interactions.spec.ts` (atajo 3 → `aria-pressed="true"` solo en él, la burbuja muestra su mensaje y el `href` del botón contiene el mensaje codificado; sin tocar nada, el `href` lleva el primer mensaje); `README.md`, `docs/architecture/overview.md` (`Cta`, contrato con `prompts` y `chat`); `.claude/skills/implementar-seccion/SKILL.md` (CTA → Hecha).
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npx playwright test interactions conversions viewport-fit`. En el navegador a 375 y 1280 px, claro y oscuro: cambiar de atajo con mouse y con teclado (Tab + Enter/Espacio), foco visible, fundido de la burbuja y que con reduced-motion no haya fundido. Abrir el enlace y confirmar que WhatsApp recibe el mensaje elegido.
- **Modelo sugerido**: Sonnet (script chico siguiendo el patrón de `hero-pause.ts`, tests y docs).
- **Estado**: Implementada. Notas: el fundido es la clase `is-fading` (opacidad, 180 ms) en `CtaBubble.css`; con `prefers-reduced-motion` el script cambia el texto sin fundido. El test compara el parámetro `text` del `href` (la URL usa `+` y no `%20`). Verificado con tests e2e; no se hizo la pasada manual en navegador.

## Retoques

Ajustes chicos que aparecen durante las etapas y se aplican juntos al final.

Aplicados (sesión de retoques): el fundido de la burbuja saliente se reemplazó por una entrada que sube desde abajo a la derecha y se asienta (320 ms, Web Animations API en `cta-prompts.ts`; con reduced-motion el texto cambia sin animación, y ya no existe la clase `is-fading`). Para darle vida: resplandor dorado detrás del teléfono, teléfono más grande (27 rem), hilo con fondo punteado y burbujas con el tamaño de texto del cuerpo, avatar de 3,25 rem con punto «en línea» pulsante, atajos más grandes y más aire entre texto y atajos.

El botón de enviar quedó fijo: se eliminó el efecto magnético (`src/scripts/motion/cta.ts`, `initMagnetic` y el `translate` de `.button[data-magnetic]`) y el escalado al presionar. Esto reemplaza lo que decían D1 y D10 sobre conservar `initMagnetic`.
