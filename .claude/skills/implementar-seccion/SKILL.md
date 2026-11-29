---
name: implementar-seccion
description: Reglas y etapas para llevar un boceto aprobado de Saint Aure a una sección real de la landing (header, hero, About, Services, Gallery, Stats, CTA, botón flotante). Usala siempre que se implemente, corrija o limpie una sección de este repositorio, junto con /etapas. Obliga a seguir el boceto, a que la sección entre en una pantalla, a usar la escala de tamaños compartida, a dejar un solo componente por sección sin residuos y a verificar con capturas antes de entregar.
---

# Implementar una sección de Saint Aure

Este repositorio es solo de Saint Aure. Los componentes base de `src/components/` se **adaptan en su lugar**: no se crean componentes paralelos, ni carpetas aparte para el cliente, ni variantes que la landing no use. Esta skill va junto con `landing-design` (criterio visual), `landing-motion` (movimiento) y `etapas` (plan y sesiones). Si alguna contradice a esta, manda esta.

La regla de fondo: **una sección no está terminada hasta que se vio, medida y comparada con el boceto.** Que compile y pase los tests no alcanza. Lo que falló en la etapa de About fue entregar sin mirar.

## Reglas para todas las secciones

### 1. El boceto manda

- El boceto aprobado es la especificación. Se lee entero antes de escribir código (artifact con la herramienta Artifact, `action: read`) y se anota qué tiene y qué no.
- Si el boceto no tiene un recurso, la sección tampoco: esquinas redondeadas, marco desplazado, sombra, tarjeta sobre la foto, sello, badge. No se reutilizan estilos del componente anterior sin revisar cada uno contra el boceto.
- Los textos del boceto se copian tal cual. Los datos que no estén (cifras, certificaciones, nombres) no se inventan: se piden.
- Si hay que apartarse del boceto, se pregunta antes y se anota en el plan.

### 2. La sección entra en una pantalla

- Qué secciones ocupan la pantalla completa y cuáles miden lo que su contenido necesita:

  | Orden | Sección  | Alto                                                     |
  | ----- | -------- | -------------------------------------------------------- |
  | 1     | Hero     | Pantalla completa, mínimo 40rem (`max(40rem, 100svh)`)    |
  | 2     | About    | Pantalla completa desde 64rem                            |
  | 3     | Services | Pantalla completa                                        |
  | 4     | Stats    | Lo que mida, banner bajo: como máximo 60 % de la pantalla |
  | 5     | Gallery  | Pantalla completa                                        |
  | 6     | Cta      | Pantalla completa desde 52rem                            |

- El header está siempre visible (fijo en la home, sin esconderse al bajar). Pantalla completa es `min-block-size: var(--section-screen-min)` (`100svh` menos el header).
- **Todas las secciones están a la misma distancia entre sí**: todas usan `padding-block: var(--section-padding)`, el único token de relleno de sección. En una sección de pantalla completa el contenido se estira hasta llenarla (flex o grid con `flex: 1`); no se centra, porque el sobrante quedaría como un hueco distinto en cada sección. Ninguna sección declara su propio `clamp()` de relleno.
- Ninguna sección pinta un fondo plano propio: el fondo es continuo (`.backdrop` en `<main>`, con los glows `--glow-*`). Si una sección necesita separarse, usa un borde fino o un velo traslúcido. Un resplandor detrás de una pieza se suma como glow de `.backdrop`, no como `::before` de la sección.
- Se revisa la página entera, no solo la sección: captura de página completa a 1366×768, 1440×900 y 1920×1080, en claro y oscuro, mirando las uniones con las secciones vecinas.
- Alto de la sección menor o igual a `100svh` menos el alto del header, medido a **1366×768** (el piso), con el contenido a `--section-padding` de cada borde. Tiene que cumplirse también a 1440×900 y 1920×1080, en claro y oscuro, con zoom al 100 %.
- Se logra con el relleno vertical y los tamaños de la escala compartida (regla 3), no con textos más chicos solo en esa sección ni con `overflow: hidden`.
- Se mide, no se estima. Con Playwright: `section.getBoundingClientRect().height` contra `innerHeight - header`. Cada sección corregida se suma a `tests/e2e/viewport-fit.spec.ts`.
- En móvil (375 px) se apila y puede ser más alta que la pantalla, pero sin desbordar a los costados.

### 3. Una sola escala de tamaños

- Titulares, títulos, texto y etiquetas salen de los tokens de `src/styles/tokens/typography.css`. Los tamaños dependen del ancho y del alto de la pantalla, y el relleno vertical sale de `spacing.css`.
- Ninguna sección fija su propio tamaño de titular. No se multiplica un token (nada de `calc(var(--text-heading) * 1.15)`). Si una sección necesita otro tamaño, es una señal de que la escala está mal y se corrige la escala.
- Dos secciones consecutivas tienen que sentirse del mismo sitio: mismo titular, mismo eyebrow, mismo relleno, mismo botón.
- Antes de afirmar que se usan "los tamaños reales", se lee el `font-size` calculado en el navegador, no el token.

### 4. Un componente por sección, sin residuos

- Existe un solo `Hero`, un solo `About`, un solo `Header`, un solo botón flotante. Nunca dos tipos de hero ni dos de About. Si el boceto cambia, se reescribe el componente existente.
- Al terminar una sección se borra todo lo que quedó sin uso: variantes, campos del tipo, CSS, scripts de movimiento, entradas de `src/dev/`, tests, imágenes de `src/assets/images/`, y su mención en la documentación. Se comprueba con `grep` del nombre antes de dar por borrado.
- El alcance de la limpieza es la sección que se trabaja. Las otras secciones se limpian cuando les toque (decisión de Camila, decisión D5 del plan `componentes-unicos`, ya cerrado).

### 5. Nombres precisos

- El nombre dice qué es y no repite el contexto. La sección se llama `About`, `Hero`, `Header`, `Services`, `Gallery`, `Stats`, `Cta`. Sus piezas, `AboutSteps`, `HeroPhoto`. Nada de `SectionAbout`, `AboutSection`, `AboutProfile`, `HeroStage`, `Stage*`, `Custom*`, `Saint*`, `*V2`.
- Componentes en `PascalCase`, scripts y CSS compartidos en `kebab-case`. Un archivo por componente con su `.css` hermano.
- Las clases siguen el nombre del componente (`about__steps`), no el del boceto.

### 6. Sencillez

- Un componente con su CSS, el contenido en `page.ts` y un tipo en `src/types/` con solo los campos que se usan.
- Sin comentarios en el código (CSS, `.astro`, `.ts`, `.js`, configuración), ni los que parezcan útiles. Sin colores hexadecimales ni `rgb()` fuera de la paleta de `site.ts`: se usan los tokens `--color-*` y `color-mix()`. Sin estilos en línea.
- Sin banderas de configuración "por si acaso", sin helpers de un solo uso, sin capas de abstracción. Se prefiere repetir tres líneas antes que inventar una utilidad.
- Reglas de arquitectura que siguen vigentes: tokens semánticos, estilos en `@layer components`, sin atributos `style=""` (CSP), claro y oscuro con paleta propia, WCAG 2.2 AA.

### 7. Imágenes

- Los originales de la clienta quedan en `design/originals/` (no se publican); la imagen que usa la página va en `src/assets/images/<seccion>/` con un nombre que diga qué es (`about/about-portrait.webp`, `hero/hero-photo.webp`), nunca el nombre original (`WhatsApp Image…`, `foto-prueba…`).
- Al reemplazar una foto de prueba por la definitiva se mantiene la ruta y el nombre.
- Las fotos de prueba de baja resolución se recortan con `object-fit: cover` y se avisa que se verán blandas. No se disimula con efectos.

### 8. Un solo ícono de WhatsApp

- Todos los botones de WhatsApp usan el mismo ícono, `whatsapp`, incluido el flotante. Se define por defecto en `resolveAction` y en `WhatsAppButton`; las páginas no lo repiten. Un botón nuevo que abre WhatsApp no necesita declarar el ícono.

## Etapas de una sección

Cada sección se hace en una o más sesiones con `/etapas`. Una etapa deja la build pasando y no más de una sección tocada, salvo los tokens globales (que tienen su propia etapa). Los pasos, en orden:

1. **Leer** el boceto, el contrato (`src/types/`), el componente y su CSS, y `page.ts`. Anotar qué se descarta y qué falta.
2. **Medir el punto de partida**: alto de la sección y `font-size` de titular y texto a 1366×768 y 1440×900.
3. **Implementar** la sección completa (HTML, CSS y contenido) y **borrar los residuos** (regla 4).
4. **Verificar** (todo, no una parte):
   - `npm run check`, `npm run lint`, `npm run format:check` y `npm run build`.
   - `npx playwright test` del spec que corresponde (recordar que sirve `dist/`: rehacer la build antes).
   - Capturas a 1366×768, 1440×900, 1920×1080 y 390 px, en claro y oscuro, y **mirarlas**, una al lado del boceto.
   - El alto cumple la regla 2 y el test `viewport-fit` está en verde.
5. **Revisar contra el boceto** punto por punto: composición, tamaños relativos, alineaciones, recursos que sobran (regla 1). Corregir y volver a capturar. Se entrega recién cuando la captura coincide.
6. **Cerrar** como indica `etapas`: plan actualizado, commit, mensaje de cierre. En el mensaje se dice qué se verificó y qué no, sin afirmar de más.

## Secciones pendientes de pasar por estas reglas

Orden de trabajo (cada una es una etapa propia, la siguiente solo cuando la anterior esté cerrada):

| Sección                | Estado                                                     |
| ---------------------- | ---------------------------------------------------------- |
| Escala común y test    | Hecha                                                      |
| About                  | Hecha                                                      |
| Hero                   | Hecha                                                      |
| Header y botón flotante | Hecha                                                     |
| Services (acordeón)    | Hecha                                                      |
| Gallery                | Sin plan                                                   |
| Stats                  | Hecha                                                      |
| CTA                    | Hecha                                                      |
| Footer                 | Sin plan                                                   |

Al abrir cada una: limpiar sus variantes sin uso, los tipos y los scripts asociados, y sumar la sección al test `viewport-fit`.

## Señales de que se está haciendo mal

- Se escribe CSS antes de haber leído el boceto.
- Se copia un bloque de otro componente (`.about__image-wrap`, `.section-title--accent`) sin mirar qué recursos trae.
- Se dice "tamaños reales" sin haber leído el `font-size` calculado.
- Se entrega sin capturas, o con capturas que no se miraron.
- Aparece un nombre con `Profile`, `Stage`, `Section`, `V2` o un segundo componente del mismo tipo.
- Se agrega una variante o una opción "por si la clienta pide otra cosa".
- La sección necesita scroll para verse completa en 1366×768.
