# Responsive de Saint Aure

Alcance: plantilla (componentes y tests), más el número de WhatsApp del cliente en `site.ts`.

El objetivo de fondo: ninguna sección se ve cortada ni desborda en ninguna resolución, de móvil a escritorio, y todas las secciones están a la misma distancia entre sí.

## Decisiones

- **D1**: El contrato "una pantalla" (skill `implementar-seccion`, regla 2) sigue siendo el piso de 1366×768. En pantallas más bajas (por ejemplo 1280×593, que es 1280×720 con la barra del navegador) una sección puede ser más alta que la pantalla, pero nunca puede cortar contenido.
- **D2**: Cta ya no es de pantalla completa: mide lo que su contenido necesita, para que la distancia con Gallery sea la misma que entre las demás secciones (pedido de Camila). Es la única sección con ese cambio.
- **D3**: En móvil y tablet hasta 70 rem, Services es un acordeón vertical y no lleva segmentos ni flechas: cada fila abre su servicio al tocarla.
- **D4**: El botón de pausa de animaciones del hero va arriba a la izquierda en móvil (el botón flotante de WhatsApp ocupa abajo a la derecha).
- **D5**: Número de WhatsApp del cliente: `+54 9 341 360-3419`, en `business.whatsapp` y `business.telephone`.

## Ya hecho (commit `fix: responsive de servicios, contacto, pausa y whatsapp`)

- Services: alto mínimo de la lista 23,5 rem (el botón ya no se corta a 1280×593); navegación oculta hasta 70 rem (D3).
- Cta: sin alto de pantalla completa (D2). `viewport-fit.spec` pasa Cta de "ocupa" a "entra en".
- Hero: botón de pausa arriba a la izquierda hasta 64 rem (D4).
- `site.ts`: número de WhatsApp (D5).
- `services.spec`: el test de segmentos se salta en móvil.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/responsive-saint-aure.md <número>`. Todas cargan la skill `implementar-seccion` y miden con capturas a 1280×593, 1366×768, 1920×1080, 1024×600, 820×1180, 390×844 y 360×640, en claro y oscuro.

### Etapa 1: Services en tablet y pantallas bajas

- **Objetivo**: Services se ve completo y bien proporcionado a 820 y 1024 px de ancho y en escritorio de poca altura; el acordeón vertical no mide más de lo necesario (hoy ~970 a 1100 px en tablet).
- **Leer antes**: D1, D3; `src/components/sections/Services/Services.css` y `Services.astro`; `src/scripts/services.ts`; `tests/e2e/services.spec.ts`.
- **Archivos**: `Services.css`, `tests/e2e/services.spec.ts`, `tests/e2e/viewport-fit.spec.ts`.
- **Verificación**: `npm run check`, `lint`, `format:check`, `build`, `npx playwright test services viewport-fit`. Capturas con la fila abierta en cada servicio (los textos más largos), mirando que el botón, "Incluye" y las fotos no se corten. Decidir si el punto de corte de 70 rem sube o si el acordeón horizontal se adapta mejor a 1024 px.
- **Modelo sugerido**: Opus (layout con container queries y medidas).
- **Estado**: Implementada. Se midió a los siete tamaños: a 820 y 1024 px el acordeón vertical (28 rem abierto, 4 filas de 4,25 rem) no corta nada y queda centrado, así que no se tocó. El corte de 70 rem se mantiene: a 1024 px la foto del acordeón horizontal quedaría de ~40 px. Lo que sobraba era el alto de la fila abierta en móvil (hasta 130 px de hueco a 600 px): ahora 46 rem hasta 40 rem de ancho, 50 rem hasta 30 rem y 53 rem hasta 22 rem (a 320 px el contenido rozaba el borde). Test nuevo en `services.spec` que comprueba que el contenido de cada servicio no sale del panel a 320, 360, 390, 600, 820, 1024 y 1280×593.

### Etapa 2: Hero en móvil y pantallas bajas

- **Objetivo**: el hero se ve completo y legible a 360 px y en escritorio bajo (1280×593); el botón de pausa se distingue sobre la foto; los botones del hero no quedan tapados por el botón flotante.
- **Leer antes**: D1, D4; `Hero.css`, `HeroPause.css`, `hero-tokens.css`; `tests/e2e/hero.spec.ts`.
- **Archivos**: `Hero.css`, `HeroPause.css`, `tests/e2e/hero.spec.ts`.
- **Verificación**: lo habitual más `npx playwright test hero`. Mirar el hero recién cargado a 390×844 y 360×640: "Explore my art" tiene que verse entero. Comprobar que el texto no se monta sobre la foto a 820 px.
- **Modelo sugerido**: Opus (medidas con `--u` y composición).
- **Estado**: Implementada. Hasta 40 rem de ancho la foto se limita a 40 svh de alto y las acciones dejan libre el carril del botón flotante (`padding-inline-end: 4.5rem`), así que "Explore my art" baja debajo de "Book your glam" en vez de quedar tapado. A 390×844 las dos acciones se ven al cargar; a 360×640 quedan justo debajo de la primera pantalla (empiezan en 647 px) porque el texto solo ya ocupa unos 450 px, y se ven enteras al bajar. El botón de pausa lleva el borde de los botones del header y un velo translúcido. A 820 px el texto no se monta sobre la foto y a 1280×593 no se corta nada (el hero mide 640 px por el mínimo de 40 rem, D1), así que no se tocaron. Tests nuevos en `hero.spec`: el flotante no tapa las acciones a 360, 390, 820 y 1280×593, y las dos acciones entran a 390×844.

### Etapa 3: Botón flotante y header en todos los anchos

- **Objetivo**: el botón flotante de WhatsApp no tapa contenido importante en móvil (botones, pie de página, formulario) y respeta el área segura; el header y el menú móvil funcionan entre 320 y 1280 px, incluido el intervalo 700 a 1000 px donde el menú de escritorio puede apretarse.
- **Leer antes**: D4; `src/components/ui/WhatsAppButton/`, `src/components/layout/Header/`; `tests/e2e/layout.spec.ts`.
- **Archivos**: `WhatsAppButton.css`, `Header.css`, `layout.spec.ts`.
- **Verificación**: lo habitual más `npx playwright test layout interactions`. Capturas a 320, 390, 768, 900, 1024 y 1280 px con el menú abierto y cerrado.
- **Modelo sugerido**: Sonnet.
- **Estado**: Implementada. El header no se tocó: a 320, 390, 640, 700, 768, 900, 1024 y 1280 px queda en una fila de 72 px sin montarse ni desbordar, y el menú móvil abierto no llega al botón flotante. El problema estaba en el pie: desde 768 px el flotante tapaba "Términos y condiciones". `Footer.css` suma abajo el carril del flotante (4,5 rem, el mismo que usa el hero, más el área segura), así la última fila queda por encima del botón al llegar al final. El flotante suma `env(safe-area-inset-*)` a su distancia del borde (hoy vale 0 porque el viewport no usa `viewport-fit=cover`). Tests nuevos en `layout.spec`: al final de la página el flotante no tapa enlaces del pie, y el header queda en una fila sin solaparse, a 320, 390, 768, 900, 1024 y 1280 px.

### Etapa 4: About, Gallery y Stats en móvil y tablet

- **Objetivo**: auditar y corregir estas tres secciones a 360, 390, 820 y 1024 px y en escritorio bajo. About mide 1468 px a 820 de ancho y 1792 px a 360; revisar si es proporcionado. Gallery y Stats: que ninguna foto, tarjeta ni cifra se corte o desborde.
- **Leer antes**: D1; `About`, `Gallery`, `Stats` (`.astro` y `.css`); `viewport-fit.spec.ts`.
- **Archivos**: los CSS de las tres secciones y sus tests.
- **Verificación**: lo habitual más `npx playwright test viewport-fit layout`. Capturas de cada sección en los siete tamaños.
- **Modelo sugerido**: Opus.
- **Estado**: Implementada. Se midió a los siete tamaños en claro y oscuro: ninguna de las tres secciones desborda ni corta contenido. Stats no se tocó. About entre 40 y 64 rem pone la foto al lado de los pasos (columnas 2fr y 3fr, la foto se estira al alto de los pasos), y a 820 px pasa de 1468 a 1027 px. Los pasos solo igualan su alto desde 64 rem, así que en móvil ya no quedan huecos (a 360 px About pasa de 1792 a 1699 px). La foto de About se encuadra en `object-position: 40% 35%` (cambio de Camila). En Gallery la tarjeta de Instagram usa la versión compacta hasta 64 rem y el usuario ya no se parte en dos líneas a 820 px. Tests nuevos en `layout.spec`: foto al lado de los pasos a 640 y 820 px, y el usuario de Instagram en una línea a 360, 820, 1024 y 1280 px.

### Etapa 5: Contacto, pie de página y distancias entre secciones

- **Objetivo**: Cta y Footer se ven bien en todos los tamaños, y la distancia entre cualquier par de secciones consecutivas es la misma (D2). El chat de Cta no se aprieta a 1024 px y las burbujas de preguntas no empujan el contenido fuera de pantalla.
- **Leer antes**: D1, D2; `Cta.css`, `CtaChat.css`, `CtaPrompts.css`, `Footer.css`, `backdrop.css`, `spacing.css`.
- **Archivos**: los CSS de Cta y Footer, `tests/e2e/layout.spec.ts`.
- **Verificación**: lo habitual más `npx playwright test layout viewport-fit`. Medir con Playwright el espacio vacío entre el contenido de cada sección y el de la siguiente, y comprobar que coincide en los siete tamaños.
- **Modelo sugerido**: Sonnet.
- **Estado**: Implementada. Se midió el espacio vacío entre secciones a 1280×593, 1366×768, 1024×600, 820×1180, 390×844 y 360×640: Gallery, Cta y las demás ya estaban a `--section-padding` de cada borde, y el chat de Cta no se aprieta a 1024 px ni a 360 px. Lo único distinto era el pie, con `--space-fluid-md` arriba (25 a 49 px contra 40 a 57 px): ahora usa `--section-padding` arriba y abajo (más el carril del flotante). Test nuevo en `layout.spec`: el relleno vertical de About, Services, Stats, Gallery, Cta y el relleno superior del pie coinciden en los seis tamaños.

### Etapa 6: Test de responsive general y documentación

- **Objetivo**: un test e2e que recorre una lista de resoluciones y falla si hay scroll horizontal o contenido cortado por `overflow: hidden`; la documentación refleja lo que cambió.
- **Leer antes**: D1 a D5; `tests/e2e/viewport-fit.spec.ts`, `tests/e2e/fixtures.ts`; `docs/architecture/overview.md` (secciones Cta y Services), `.claude/skills/implementar-seccion/SKILL.md` (tabla de la regla 2), `README.md`.
- **Archivos**: `tests/e2e/responsive.spec.ts` (nuevo), `docs/architecture/overview.md` (Cta ya no es pantalla completa; Services sin navegación en móvil), `implementar-seccion/SKILL.md` (fila de Cta en la tabla), `README.md` (quitar el pendiente del número de WhatsApp).
- **Verificación**: `npm run build`, `npm run test:e2e` completo, `npm run check:launch`.
- **Modelo sugerido**: Sonnet.
- **Estado**: Pendiente.

## Retoques
