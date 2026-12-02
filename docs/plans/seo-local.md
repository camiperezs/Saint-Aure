# SEO local

Alcance: plantilla (etapa 1) y cliente (etapas 2 y 3).

Estado de partida: la plantilla ya emite `twitter:card`, `apple-touch-icon`, manifest, canonical, `og:*` y JSON-LD. Lo que falta es contenido del cliente que alimenta esas piezas y un campo de la plantilla (`areaServed`). El `theme-color` vacío en `BaseLayout.astro` es intencional: lo completa `theme-color.js` antes del primer render, no se toca.

## Decisiones

- **D1**: `robots` queda en `"noindex, nofollow"` mientras el sitio viva en `saint-aure.netlify.app`. Se pasa a `"index, follow"` solo cuando el cliente compre `saint-aure.com.ar` y el dominio apunte al sitio. Es la última etapa y no se adelanta.
- **D2**: `site.url` es `https://saint-aure.com.ar` (con guion; el plan decía antes `saintaure.com.ar`, error corregido). El dominio ya está conectado en Netlify como primario y `www` redirige a él; falta que termine de propagarse el DNS. No se cambia a la URL de Netlify: canonical, sitemap y JSON-LD quedan listos para el dominio real.
- **D3**: `areaServed` es una lista de ciudades (`string[]`) en `BusinessInfo`, que `structured-data.ts` emite como `areaServed` con `@type: City`. Rosario, Roldán y Baigorria.
- **D4**: la imagen para compartir es de 1200×630 y vive en `public/brand/og-cover.jpg`, referenciada desde `site.seo.image`. Pesa menos de 300 KB.
- **D5**: `address.street` no puede quedar como "Rosario, Santa Fe". Camila decidió no publicar la dirección exacta: `street` es opcional en `PostalAddress`, se omite y queda ciudad más `region: "Santa Fe"`.

## Plan por etapas

Cada etapa se implementa en una sesión nueva con `/etapas docs/plans/seo-local.md <número>`.

### Etapa 1: `areaServed` en la plantilla

- **Objetivo**: `BusinessInfo` acepta `areaServed` y el JSON-LD lo emite. Sin el campo, la salida no cambia.
- **Leer antes**: D3, `src/types/business.ts`, `src/utils/structured-data.ts`, `docs/guides/template-updates.md`.
- **Archivos**: `src/types/business.ts`, `src/utils/structured-data.ts`, y un test unitario o e2e de SEO si ya existe uno para el JSON-LD.
- **Verificación**: `npm run check`, `npm run lint`, `npm run format:check`, `npm run build` y revisar el `<script type="application/ld+json">` en `dist/index.html`. Después `npm run test:e2e` solo del spec de SEO si existe.
- **Modelo sugerido**: Sonnet (cambio chico de contrato siguiendo el patrón existente).
- **Estado**: Implementada. `areaServed?: string[]` en `BusinessBase`; el JSON-LD lo emite como lista de `City` y lo omite si falta o está vacío. El spec `seo.spec.ts` valida la forma cuando existe.

### Etapa 2: Datos del negocio y imagen para compartir

- **Objetivo**: el JSON-LD sale completo y los enlaces compartidos en WhatsApp e Instagram muestran imagen.
- **Leer antes**: D4 y D5, `src/config/site.ts` (bloques `seo` y `business`), `src/types/business.ts`.
- **Archivos**: `src/config/site.ts` (`seo.image`, `business.areaServed`, `openingHours`, `address` con `region`), `public/brand/og-cover.jpg`.
- **Verificación**: `npm run check`, `npm run build`, revisar `og:image`, `og:image:alt` y el JSON-LD en `dist/index.html`. Validar el JSON-LD con el Rich Results Test o el validador de schema.org usando el HTML de la build. Probar la vista previa con un enlace real de Netlify.
- **Modelo sugerido**: Sonnet (contenido).
- **Estado**: Implementada. Portada de `gallery/balayage-caramel.webp` recortada a 1200×630 (84 KB) en `public/brand/og-cover.jpg`. `areaServed` y `region` cargados. `street` pasó a opcional en `PostalAddress` (también en `Location.astro` y el JSON-LD). Sin `openingHours`: Camila los pasa más adelante. Pendiente de la etapa: probar la vista previa en WhatsApp con el dominio ya propagado.

### Etapa 3: Apertura de indexación (cuando exista el dominio)

- **Objetivo**: el sitio se indexa en `saint-aure.com.ar`.
- **Leer antes**: D1, `src/config/site.ts`, `src/pages/robots.txt.ts`, `scripts/check-launch.ts`.
- **Archivos**: `src/config/site.ts` (`robots: "index, follow"`).
- **Verificación**: `npm run build`, `npm run test:e2e` completo, `npm run check:launch`. Con el dominio activo: abrir `/robots.txt` y `/sitemap-index.xml`, alta en Google Search Console, enviar el sitemap y crear o vincular el Perfil de Negocio de Google con la URL del sitio. Correr Lighthouse y confirmar SEO 100.
- **Modelo sugerido**: Sonnet.
- **Estado**: Pendiente. Netlify muestra "DNS propagating" para `saint-aure.com.ar` y `www`. Se hace cuando el dominio responda con HTTPS; antes de pasar a `index, follow` confirmar que Netlify emitió el certificado.

## Retoques

Ajustes chicos que aparecen durante las etapas y se aplican juntos al final.

- `playwright.config.ts` tiene el puerto 4399 fijo y `reuseExistingServer`: si otro proyecto usa ese puerto, el spec corre contra el sitio equivocado. Evaluar un puerto propio o `reuseExistingServer: false`.
