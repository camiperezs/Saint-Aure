# Textos nuevos y Stats "Placa dorada"

Alcance: **cliente** (Saint Aure). Los componentes se adaptan en su lugar, sin crear paralelos (skill `implementar-seccion`, regla 4).

Boceto aprobado: artifact https://claude.ai/artifact/SZD7pu8WbFz4KWh7MxR57d, propuesta **3 · Placa dorada** (leerlo con `Artifact action: read` antes de la etapa 3). Las propuestas 1, 2, 4 y 5 se descartan.

Se implementa en este orden: textos del Hero, textos de About y Services, y recién después Stats, porque el texto de Stats nombra los servicios con sus nombres nuevos.

## Decisiones

- **D1 — Stats es un banner de una sola variante.** Se borran las variantes `row`, `cards` y `ruled`, el campo `variant`, `kind: "text"`, `description` y `action` del tipo `Stats`, y todo el CSS, el script y las entradas de `src/dev/catalog.ts` y de `tests/e2e/motion.spec.ts` que dependan de ellos (regla 4: grep antes de dar por borrado). Queda: `eyebrow?`, `title`, `items` (`value`, `label`, `description?`).
- **D2 — Altura de banner.** En escritorio la sección ocupa **la mitad de la pantalla o poco más: ≤ 60 svh** medido a 1366×768, 1440×900 y 1920×1080 (en 1366×768 son unos 400 px). Se logra con el relleno vertical y los tokens de la escala común, sin achicar texto solo aquí. En 390 px se apila a una columna y puede ser más alta que la pantalla, sin desborde lateral. Si con el título centrado arriba no baja de 60 svh, plan B ya aprobado: título a la izquierda (columna de ~30 %) y las tres placas a la derecha, en una sola fila.
- **D3 — Composición (fiel al boceto 3).** Banda oscura a ancho `wide`. Título centrado (eyebrow + titular, texto del sitio actual: "Saint Aure en números" / "Una trayectoria que respalda cada servicio", con "cada servicio" en itálica dorada como el resto de titulares con acento). Debajo, tres placas iguales: marco exterior de 1 px, marco interior de 1 px a 8 px de distancia, fondo en degradé casi negro, filete dorado de 2 px centrado arriba, cifra serif dorada, separador corto, etiqueta en mayúsculas, descripción. Nada que el boceto no tenga (sin sombras, sin radios, sin íconos).
- **D4 — Siempre sobre oscuro.** Se usa `theme="dark"` de `SectionShell`, así la banda de oro sobre negro se ve igual en claro y oscuro y el contraste no depende del tema. Verificar con `npm run check:contrast` y mirando las capturas en claro.
- **D5 — Detalle visual que la hace resaltar: brillo especular que recorre el marco.** Al entrar en pantalla, un destello de luz dorada recorre una vez el marco interior de cada placa (conic-gradient con `@property --sheen-angle`, recortado a 1 px con máscara; solo CSS, sin `style=""`). Escalonado entre placas (stagger de `config.ts`). Después queda el filete estático y el destello se repite al hacer hover sobre la placa. Las cifras usan degradé dorado (`brand-200` a `brand-400`) y siguen contando (`countNumbers`). Con `prefers-reduced-motion` y sin JS queda todo estático y visible. Si en la captura el destello se ve recargado, se baja la opacidad, no se agregan otros efectos.
- **D6 — Contenido de Stats.** Tres placas:
  1. `16+` · "Años creando belleza" · "Perfeccionamiento continuo desde 2008".
  2. `5` · "Servicios" · "Cada uno pensado a medida de tu cabello" (**texto propuesto por Claude en el boceto; confirmar con Camila**).
  3. `3` · "Zonas de atención" · "Rosario, Roldán y Baigorria, presencial y a domicilio".
     Se cambió "Rosario, Roldán y Baigorria" como cifra por "3" porque el texto largo no entra en una placa a tamaño de cifra.
- **D7 — Hero.** El texto de la izquierda queda así (el titular y los párrafos reemplazan a los de hoy; los botones no cambian):
  - eyebrow: queda `Saint Aure` (corrección de Camila: "THE ARTIST BEHIND THE MAGIC" no es del Hero sino de About Me; ver D8)
  - titular: `Hola, soy Tomás.`
  - párrafos (tres, en este orden):
    1. "16 años creando belleza, rompiendo reglas y haciendo de mi locura una forma de arte."
    2. "No hago simplemente pelo. Creo versiones de vos que todavía no conocés, pero que vas a amar."
    3. "Mucho talento. Mucha pasión. Cada creación, una declaración de identidad."
  - Contrato: `Hero.description: string` pasa a `Hero.paragraphs: string[]` y `Hero.titleLines` queda con una línea. Hay que medir que el bloque con tres párrafos siga entrando en una pantalla a 1366×768 (regla 2); si no entra, el recurso es el relleno y la medida del texto, no un tamaño propio.
- **D8 — About.** `eyebrow`: `About Me`. **Pendiente de confirmar con Camila en la etapa 2:** el texto `THE ARTIST BEHIND THE MAGIC` pertenece a About Me (¿reemplaza al eyebrow, o va como subtítulo bajo "About Me"?). Los tres pasos se reemplazan por los de abajo (título / descripción):
  1. **Let's talk, babe** / "Me contás qué soñás, analizamos tu cabello y encontramos esa versión de vos que merece salir a la luz. Acá no improvisamos, creamos."
  2. **Luxury, no surprises** / "Cada cabello es un universo y cada servicio una experiencia personalizada. Presupuestos claros, asesoramiento real y cero letra chica."
  3. **Your moment** / "En mi espacio, en tu casa o en ese evento. Me encargo de que te sientas tan espectacular como te vas a ver."
- **D9 — Nombres de servicios y hashtags.** Los cinco nombres nuevos son: `Bridal Glam`, `Balayage Art`, `Events Glam`, `Color & Glow`, `Sleek Hair` (en ese orden, que es el actual). Son el `title` de cada servicio en `page.ts` y también el texto de los hashtags de About, para que no puedan desfasarse: `specialties` se arma desde `services` (`label` = título, `href` = `#services-<id>`). Cada `Service` gana un `id` corto (`bridal-glam`, `balayage-art`, `events-glam`, `color-glow`, `sleek-hair`) y el `<li>` del acordeón lleva `id="services-<id>"`. Como el título también alimenta el mensaje de WhatsApp y el select del formulario, esos textos cambian solos.
- **D10 — Los hashtags son links que abren el servicio.** `specialties` pasa de `string[]` a `{ label; href }[]` y se renderizan como `<a>`. Sin JS el ancla lleva al `<li>`. Con JS, `initServices` lee `location.hash` al cargar y en `hashchange` (y en el click del hashtag, porque repetir el mismo hash no dispara el evento): abre el servicio correspondiente y hace scroll suave a la sección (`scroll-margin-top` por el header; sin animación con `prefers-reduced-motion`). Foco y `aria-expanded` quedan coherentes con el resto del acordeón. Ya hay un script en `src/scripts/services.ts`; no se crea otro.
- **D11 — Ortografía.** Se corrigieron al escribir: "indentidad" → "identidad", "soñas" → "soñás", "Aca" → "Acá", "Tomás" con tilde en el Hero (el sitio decía "Tomas"; ver Retoques).

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/textos-y-stats-placa.md <número>`.

### Etapa 1: Hero con los textos nuevos

- **Objetivo**: el Hero muestra eyebrow, "Hola, soy Tomás." y los tres párrafos junto a la foto, y sigue entrando en una pantalla.
- **Leer antes**: D7, D11. Skill `implementar-seccion` (reglas 2 y 3) y `landing-design`. Archivos: `src/types/hero.ts`, `Hero.astro`, `Hero.css`, `HeroTitle.astro`/`.css`, `HeroEyebrow.css`, `hero-tokens.css`, el bloque `hero` de `src/content/page.ts`.
- **Archivos**: `src/types/hero.ts`, `src/components/sections/Hero/Hero.astro`, `Hero.css` (y `HeroTitle.css` si hace falta), `src/content/page.ts`, `tests/e2e/viewport-fit.spec.ts` (si el hero ya está, solo se confirma que pasa), `src/dev/catalog.ts` si arma un Hero.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, `npx playwright test viewport-fit`. Capturas a 1366×768, 1440×900, 1920×1080 y 390 px, claro y oscuro: leerlas. Medir el alto del Hero a 1366×768.
- **Modelo sugerido**: Opus (ajuste visual y de altura con tres párrafos).
- **Estado**: Implementada.

### Etapa 2: About y Services (nombres, pasos y hashtags con link)

- **Objetivo**: About dice "About Me" y muestra los pasos nuevos; los hashtags son los cinco nombres nuevos y cada uno lleva al servicio con su foto abierta; Services muestra los mismos nombres.
- **Leer antes**: D8, D9, D10, D11. Archivos: `src/types/about.ts`, `src/types/services.ts`, `About.astro`/`About.css`, `Services.astro`/`Services.css`, `src/scripts/services.ts`, `src/content/page.ts`. Skill `landing-motion` si el scroll suave necesita ajuste.
- **Archivos**: `src/types/about.ts` (`specialties` de `string[]` a `{ label; href }[]`), `src/types/services.ts` (campo `id`), `About.astro`, `About.css` (el hashtag pasa a ser link: foco visible y hover, mismo aspecto), `Services.astro` (`id` del `<li>`), `Services.css` (`scroll-margin-top`), `src/scripts/services.ts` (abrir por hash), `src/content/page.ts`, `tests/e2e/` (un test nuevo corto: abrir `/#services-color-glow` deja ese servicio con `aria-expanded="true"`; click en el hashtag hace lo mismo).
- **Verificación**: `check`, `lint`, `format:check`, `build`, `npx playwright test` del spec nuevo y de `viewport-fit`. En el navegador: click en cada uno de los cinco hashtags, con el servicio que ya estaba abierto y con otro; teclado (Tab, Enter); a 1366×768 y 390 px. Comprobar que el select del formulario y el mensaje de WhatsApp muestran los nombres nuevos.
- **Modelo sugerido**: Sonnet (sigue los patrones de About y del script existente). Pasar a Opus si el scroll o el foco dan problemas.
- **Estado**: Pendiente.

### Etapa 3: Stats, estructura de la placa dorada

- **Objetivo**: la sección Stats se ve como el boceto 3 (tres placas con doble marco y filete dorado, banda oscura) y ocupa ≤ 60 svh en escritorio; apila bien en móvil. Todavía sin el destello.
- **Leer antes**: D1 a D4, D6. El artifact del boceto. Skill `implementar-seccion` (reglas 1 a 4, 6) y `landing-design`. Archivos: `src/types/stats.ts`, `Stats.astro`, `Stats.css`, `SectionShell.astro`/`.css`, `src/styles/tokens/typography.css` y `spacing.css` (escala común), `src/content/page.ts` (bloque `stats`), `src/types/section.ts`, `PageSections.astro`.
- **Archivos**: `src/types/stats.ts`, `Stats.astro`, `Stats.css`, `src/content/page.ts`, `src/dev/catalog.ts`, `README.md` (mención de variantes), `tests/e2e/viewport-fit.spec.ts` (suma Stats con el límite de D2), `src/scripts/motion/stats.ts` (quitar lo que dependía de `ruled` y de `kind: "text"`).
- **Verificación**: `check`, `lint`, `format:check`, `build`, `npx playwright test viewport-fit motion`, `npm run check:contrast`. Capturas a 1366×768, 1440×900, 1920×1080 y 390 px, claro y oscuro, una al lado del boceto. Leer el `font-size` calculado de titular y texto. Aplicar el plan B de D2 solo si la altura no cumple.
- **Modelo sugerido**: Opus (diseño visual fiel a boceto, medición).
- **Estado**: Pendiente.

### Etapa 4: Stats, detalle premium y cierre

- **Objetivo**: el destello especular de D5 y el degradé dorado en las cifras, con reduced-motion cubierto; el plan queda cerrado.
- **Leer antes**: D5. Skill `landing-motion`. Archivos: `Stats.css`, `src/scripts/motion/stats.ts`, `src/scripts/motion/config.ts`, `tests/e2e/motion.spec.ts`.
- **Archivos**: `Stats.css` (`@property --sheen-angle`, animación, hover, `prefers-reduced-motion`), `src/scripts/motion/stats.ts` (dispara el destello al entrar y mantiene el conteo), `tests/e2e/motion.spec.ts`; cierre: `README.md` si cambia la tabla de componentes, `.claude/skills/implementar-seccion/SKILL.md` (Stats en "Hecha"), y borrar este plan.
- **Verificación**: `check`, `lint`, `format:check`, `build`, `npx playwright test` completo, `check:contrast`. En el navegador: ver el destello en vivo (no alcanza con la captura), con reduced-motion activado y sin JS. Que no se vea parpadeo ni salto de layout.
- **Modelo sugerido**: Opus (movimiento fino y CSS moderno).
- **Estado**: Pendiente.

## Retoques

Lo de abajo no es parte de las etapas. Camila decide si se aplica:

- ¿El título del About ("Hola, soy Tomas. Hace 16 años que convierto lo que imaginás en cabello a medida") se mantiene, ahora que el Hero también dice "Hola, soy Tomás."? Se repite el saludo.
- "Tomas" sin tilde aparece en el alt de la foto y en la firma de la cita ("Tomas Mooney"). Pasar a "Tomás" si corresponde.
- La galería y el `category` de los servicios usan los nombres viejos ("Balayage", "Bridal", "Color"). Alinearlos con los nuevos.
- Confirmar el texto de la placa "5 Servicios" (D6) y "Años creando belleza" frente al actual "años de experiencia".
- La descripción SEO de `site.ts` y el `title` de la página siguen con los textos anteriores.
