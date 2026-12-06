# Auditoría SEO e indexación — trebor-dev.com

**Fecha:** 2026-12-05 · **Alcance:** `https://www.trebor-dev.com/`, `/en/`, `/es/`, `robots.txt`, `sitemap.xml`, metadatos, JSON-LD, señales de entidad.
**Método:** inspección de fuente + build local + evidencia en vivo (curl, DNS DoH, Lighthouse 13.6 móvil, Chrome DevTools) + comprobación de indexación (Bing/Google `site:`) + registro/DNS.
**Fuera de alcance:** revisión manual de accesibilidad, pruebas de campo CrUX (no hay datos), seguridad.

> **Hallazgo que domina todo:** el `canonical`, `hreflang`, `og:url`, `sitemap.xml` y `robots.txt` apuntan a `https://trebor-dev.com`, pero **el apex no tiene registro DNS y no resuelve**. El sitio sólo existe en `https://www.trebor-dev.com`. Ningún buscador puede llegar a la URL que el sitio declara como canónica.

---

## Resumen ejecutivo

1. **El apex está roto (DNS):** `trebor-dev.com` no tiene A, AAAA ni CNAME. Petición al apex → `530 error 1016`. Todo el SEO del sitio apunta ahí. Esto, por sí solo, impide que Search Console verifique el dominio, que el sitemap se pueda leer y que los enlaces a la marca (sin `www`) funcionen siquiera para una persona.
2. **No hay verificación ni envío de sitemap:** no existe `google-site-verification` (HTML/meta), ni `BingSiteAuth.xml`, ni TXT de verificación. Hasta hoy el sitio no se ha pedido indexar. El dominio se registró el **2026-11-25** (10 días) y no tiene capturas en Wayback ni resultados en `site:`.
3. **Lighthouse SEO = 100 y aun así el sitio no es indexable.** Es exactamente el caso que advierte la skill: el score automático mide la etiqueta, no la alcanzabilidad. Los problemas reales son de infraestructura, consistencia de entidad y enlazado interno.

Para tu objetivo concreto ("que al buscar _Robert Caraballo_ salga el portafolio en primera página"): es alcanzable en cuanto el dominio resuelva, haya verificación y las señales de nombre sean consistentes. Hoy compiten LinkedIn y GitHub, y el sitio no puede entrar en la conversación porque el host canónico no existe.

---

## Evidencia

| Señal                     | Condición                     | Resultado                                             | Fuente                                  |
| ------------------------- | ----------------------------- | ----------------------------------------------------- | --------------------------------------- |
| DNS apex                  | `A`/`AAAA`/`CNAME`            | **Sin registros** (NODATA con SOA de Cloudflare)      | Cloudflare DoH + Google DoH, 2026-12-05 |
| HTTPS apex                | `https://trebor-dev.com/`     | **530 · error 1016**                                  | curl `--resolve` a IP de Cloudflare     |
| HTTPS `www`               | `https://www.trebor-dev.com/` | **200**                                               | curl                                    |
| HTTP → HTTPS              | `http://www.trebor-dev.com/`  | 301 → `https://www…`                                  | curl                                    |
| `www` → apex              | Regla declarada en ADR-0006   | **No existe** (www responde 200)                      | curl                                    |
| Certificado               | SAN                           | `trebor-dev.com`, `*.trebor-dev.com` válido           | openssl                                 |
| Lighthouse móvil `/`      | Lab, throttle simulado        | Perf **98**, A11y **100**, BP **92**, SEO **100**     | Lighthouse 13.6                         |
| Lighthouse móvil `/en/`   | Lab, throttle simulado        | Perf **96**, A11y **100**, BP **92**, SEO **100**     | Lighthouse 13.6                         |
| LCP / CLS / TBT           | `/` y `/en/`                  | 1.7 s / 0 / 130 ms · 2.3 s / 0 / 110 ms               | Lighthouse                              |
| Agentic Browsing          | `/`                           | **100**                                               | Lighthouse 13.6                         |
| `site:trebor-dev.com`     | Bing                          | **0 resultados**                                      | bing.com                                |
| `site:www.trebor-dev.com` | Bing                          | **0 resultados**                                      | bing.com                                |
| Wayback                   | ambos hosts                   | **0 capturas**                                        | CDX API                                 |
| Edad del dominio          | RDAP                          | Registrado **2026-11-25**, expira 2027-11-25          | Verisign RDAP                           |
| `/es/`                    | GET                           | **200** con `noindex` + meta-refresh (no 301)         | curl                                    |
| `/es/perfil`              | GET                           | **404** (el alias `/es/*` no se aplica)               | curl                                    |
| `sitemap.xml`             | Desde www                     | 200, pero `<loc>` = apex inexistente                  | curl                                    |
| `robots.txt`              | Desde www                     | 200, `Sitemap:` = apex inexistente                    | curl                                    |
| JSON-LD en vivo           | `/`                           | `WebSite.name` = `alternateName` = "Robert Caraballo" | curl + parse                            |
| Build local               | `/`                           | `WebSite.name` = "Trebor"                             | `dist/index.html`                       |
| Verificación GSC/Bing     | HTML/meta/archivo             | **Ausente** (404 / sin TXT)                           | curl + DNS TXT                          |
| `/api/contact`            | POST desde el sitio           | 503 `unavailable` y **ningún formulario lo llama**    | curl + grep                             |
| Consola                   | CSP                           | Bloquea `static.cloudflareinsights.com/beacon.min.js` | Lighthouse `errors-in-console`          |

---

## Críticos

### C1 · El host canónico no resuelve — toda la indexación está bloqueada

- **Dónde:** `astro.config.mjs:42` (`site: PUBLIC_SITE_URL`), `src/config/env.ts:11-36`, `src/infra/layouts/BaseLayout.astro:38` (canonical), `:155-158` (hreflang + x-default), `:166` (`og:url`), `src/pages/robots.txt.ts:9`, `src/pages/sitemap.xml.ts:24-28`, `docs/decisions/0006-landing-en-la-raiz-y-apex-canonico.md`.
- **Impacto:** el `canonical` de `/` es `https://trebor-dev.com/`, que devuelve error de DNS. Google y Bing no pueden resolver la URL canónica, así que:
  - Search Console no puede verificar la propiedad apex ni leer `sitemap.xml` (fetch falla).
  - Cada enlace natural a **`trebor-dev.com`** (la forma en que la gente escribe un dominio) está roto para usuarios y bots.
  - La copia que sí responde (`www`) declara ser canónica de una URL inaccesible; Google puede ignorar el canonical y quedar sin una señal limpia.
- **Evidencia:** DoH de Cloudflare y Google sin `Answer` para apex; request al apex vía IP de Cloudflare → `530 error 1016`; `www` → 200.
- **Arreglo (no requiere código):**
  1. En **Cloudflare Pages → proyecto → Custom domains**, añade `trebor-dev.com` como dominio primario (y `www.trebor-dev.com`). En una zona del mismo account, Pages crea el registro del apex por CNAME flattening.
  2. Marca el apex como **primary domain** y deja que Pages redirija `www → apex` 301 (o crea una Redirect Rule `www.trebor-dev.com/*` → `https://trebor-dev.com/$1`, 301).
  3. Verifica con los comandos de la sección _Verificación_.
- **No lo arregles cambiando `PUBLIC_SITE_URL` a `www`:** `src/config/env.ts:25-27` y ADR-0006 lo rechazan a propósito; el certificado ya cubre el apex y la marca objetivo es el apex. El problema es DNS, no la decisión.

### C2 · Nunca se ha pedido la indexación (sin Search Console, sin Bing, sin sitemap enviado)

- **Dónde:** ausencia total; `public/` no contiene archivo de verificación y el apex no publica TXT de Google.
- **Impacto:** un dominio de 10 días sin GSC no tiene forma de que Google conozca el sitemap, ni de diagnosticar la exclusión, ni de pedir indexación tras cada deploy. Es el paso que convierte "sitio publicado" en "sitio en el índice".
- **Arreglo:**
  1. Verifica hoy mismo una **propiedad de dominio** en Google Search Console (TXT en DNS). Un TXT **no necesita que el apex resuelva**, así que puedes verificarlo antes de arreglar C1.
  2. Cuando C1 esté resuelto: _Sitemaps → enviar_ `https://trebor-dev.com/sitemap.xml`; _Inspección de URL_ → pedir indexación de `/` y `/en/`.
  3. Bing Webmaster Tools: importar desde GSC o añadir el sitio; opcional, `IndexNow` con una key en `public/`.
  4. Añade el sitio al perfil de GitHub y a LinkedIn (ver M2) para que la verificación de marca no dependa sólo del DNS.

---

## Altos

### A1 · `/es/` responde 200 con meta-refresh en vez de 301 — y los enlaces profundos `/es/...` dan 404

- **Dónde:** `src/pages/es/index.astro:13-16`, `public/_redirects:5-7`.
- **Impacto:** ADR-0006 promete "`/es/` es un alias permanente 301". En producción es un **200 `noindex`** con `<meta http-equiv="refresh">`. Google lo trata como redirección blanda; no consolida señales y gasta rastreo. Peor: `/es/perfil` → **404**, así que cualquier enlace compartido con el prefijo español (`/es/proyectos`, `/es/contacto`) rompe.
- **Causa:** `dist/es/index.html` existe como asset estático y gana a la regla; además `301!` es un flag de Netlify que Cloudflare Pages no interpreta.
- **Evidencia:** `curl -sSI https://www.trebor-dev.com/es/` → `200`, sin `Location`; cuerpo de 388 bytes con `noindex` + refresh. `curl -sS https://www.trebor-dev.com/es/perfil` → `404`.
- **Arreglo:**
  1. Elimina `src/pages/es/index.astro` (deja de emitir `dist/es/index.html`).
  2. Simplifica `public/_redirects` a sintaxis válida de Cloudflare Pages: `/es/*  /  301`.
  3. Añade además una **Redirect Rule** en el edge (`/es/*` → `https://trebor-dev.com/$1`, 301) como cinturón; el edge no depende del orden de assets de Pages.
  4. Verifica: `/es/` → 301 a `/`, `/es/perfil` → 301 a `/perfil`.

### A2 · La marca en producción no coincide con el repositorio; el `WebSite` duplica el nombre

- **Dónde:** `src/config/site.ts:17` (`name: env.siteName`), `src/infra/layouts/BaseLayout.astro:56-57` (`name: site.name`, `alternateName: site.author`), `:163` (`og:site_name`), `src/pages/404.astro:5`, `.env.example:3`.
- **Impacto:** el build del repo dice `Trebor`; producción sirve `PUBLIC_SITE_NAME=Robert Caraballo`. En el JSON-LD en vivo, `WebSite.name` y `alternateName` son **el mismo string** ("Robert Caraballo"): un campo desperdiciado. El 404 en vivo dice "Trebor". Señales de marca partidas entre cabecera, schema, compartidos y documentación: malo para consolidar la entidad "Robert Caraballo".
- **Evidencia:** `og:site_name` en vivo = "Robert Caraballo"; `dist/index.html` local = "Trebor"; JSON-LD en vivo `name === alternateName`.
- **Arreglo (recomendado, alineado con tu objetivo):** nombre público **Robert Caraballo**, alias **Trebor**.
  - `PUBLIC_SITE_NAME=Robert Caraballo` (producción y `.env.example`).
  - En el schema, `WebSite.name: site.name` y `WebSite.alternateName: 'Trebor'` (constante en `site.ts`, no `site.author`).
  - Actualiza el título del 404 y la tabla del README; registra la decisión en `PRODUCT.md` (hoy dice "Nombre «Trebor»").
  - `og:site_name` queda en "Robert Caraballo", coherente con cabecera y schema.

### A3 · Las tarjetas OG muestran una web que ya no existe

- **Dónde:** `public/og/es.jpg`, `public/og/en.jpg` (commit del 2026-11-21), referenciados en `BaseLayout.astro:40,169,177`.
- **Impacto:** es la imagen que ven Google Discover, WhatsApp, LinkedIn y X al compartir. Hoy muestran:
  - Marca **Trebor** (producción sirve "Robert Caraballo").
  - H1 **"Sitios rápidos. Sin ruido. Para durar."** — copy eliminado; el H1 real es "Ideas claras. Producto real. Sin fricción.".
  - Eyebrow "Desarrollo web · Sitios estáticos" — el real es "Desarrollo de producto · Entrega".
  - Un **selector ES / EN** que la cabecera ya no renderiza (`site.ts:27`).
  - Descripción antigua.
- **Evidencia:** lectura de ambas imágenes + diff contra `src/pages/_contexts/home/index/i18n.ts:64-75`.
- **Arreglo:** regenerar ambas tarjetas con el copy y la cabecera actuales. Si quieres que no vuelva a pasar, generarlas en el build desde `homeCopy` (requiere una dependencia de generación de OG: pídemela antes de añadirla) o, como mínimo, añadir al checklist de release "regenerar OG si cambia el H1 o la marca".

### A4 · El "retrato del autor" es una foto de stock y el `alt` la presenta como real

- **Dónde:** `src/pages/_contexts/home/index/sections/Hero.astro:69-78` (imagen LCP en `/en/`), `src/assets/portrait-placeholder.jpg`, `src/pages/_contexts/home/index/i18n.ts:75` (`portraitAlt: 'Retrato provisional del autor'`), `PRODUCT.md` ("Retrato provisional").
- **Impacto:** para una consulta por tu nombre, la confianza es el factor de conversión; una cara de catálogo que un reclutador puede reconocer como stock resta credibilidad y contradice el `alt` ("retrato del autor"). También es la imagen que Google puede mostrar en resultados enriquecidos (`Person.image`, `og:image` no, pero `primaryImageOfPage` sí).
- **Arreglo:** sustituir por una foto real tuya (misma composición) y usar un `alt` con nombre y rol: "Robert Caraballo, desarrollador web". Renombra el archivo a `robert-caraballo-retrato.jpg` para una señal de imagen limpia. Si no hay foto, mejor un hero tipográfico que una foto ajena.

### A5 · La CSP bloquea la analítica de Cloudflare: no hay medición y hay errores de consola

- **Dónde:** `public/_headers:8` (`script-src` sin `static.cloudflareinsights.com`), duplicado en `vercel.json:39`.
- **Impacto:** Cloudflare inyecta `beacon.min.js` en sitios proxied; la CSP lo bloquea. Resultado: **cero datos de tráfico** (y Lighthouse BP 92 con `errors-in-console` + `inspector-issues`). Sin analítica no puedes medir si el arreglo funciona.
- **Evidencia:** mensaje textual de la consola capturado por Lighthouse.
- **Arreglo:** añade `https://static.cloudflareinsights.com` a `script-src` y `https://cloudflareinsights.com` a `connect-src`. Alternativa: desactivar Web Analytics en Cloudflare. Rebuild y re-audit.

---

## Medios

### M1 · No hay ningún enlace HTML entre `/` y `/en/`

- **Dónde:** `src/config/site.ts:27` (`showLocaleSwitcher: false`), `BaseLayout.astro:220`.
- **Evidencia:** 0 anchors de `/` → `/en/` y 0 de `/en/` → `/` en el HTML construido. La única relación es `hreflang`.
- **Impacto:** el descubrimiento del inglés depende sólo del sitemap; además, un visitante humano no tiene forma de cambiar de idioma salvo escribiendo la URL.
- **Arreglo:** añade en el pie un enlace crawlable ("English version" / "Versión en español") con `lang` y `hreflang` correctos. Es una línea y resuelve descubrimiento y usabilidad a la vez.

### M2 · El `Person` no está preparado para una consulta por nombre (entidad débil)

- **Dónde:** `BaseLayout.astro:63-79`.
- **Impacto:** el schema es correcto pero mínimo. Para "Robert Caraballo" Google construye una entidad; ayudan `description`, `hasOccupation`, `worksFor`, `address`/`addressCountry`, `sameAs` completo y un `image` real.
- **Evidencia:** JSON-LD en vivo; `sameAs` sólo LinkedIn y GitHub; sin `description` propia.
- **Arreglo:**
  - `name: 'Robert Caraballo'`, `alternateName: 'Trebor'`, `description` de una frase con rol y propuesta de valor.
  - `worksFor: { '@type': 'Organization', name: 'OrinocoDev' }`, `hasOccupation` con `Occupation.name = 'Desarrollador web'`.
  - `addressCountry` **sólo si decides publicar ubicación**; no inventar.
  - **Off-site (mayor palanca):** el perfil de GitHub se llama **"Trebor.js"**, no "Robert Caraballo", y su campo website está vacío. Cambia el nombre visible a "Robert Caraballo", añade `https://trebor-dev.com` como website y enlaza el portafolio desde LinkedIn. Para una consulta de nombre, GitHub y LinkedIn son los que hoy ocupan los resultados; que apunten aquí es lo que más mueve la aguja.

### M3 · El H1 no contiene nombre ni rol; el `jobTitle` sólo vive en el schema

- **Dónde:** `Hero.astro:31-36` + `i18n.ts:71` (H1 = "Ideas claras. Producto real. Sin fricción."), `i18n.ts:70` (eyebrow = "Desarrollo de producto · Entrega"), `BaseLayout.astro:67` (`jobTitle`).
- **Impacto:** el título y el `Person` sí llevan el nombre, pero el primer bloque de contenido no asocia nombre + rol en texto visible. Para búsquedas "Robert Caraballo desarrollador web" pierdes una señal barata.
- **Arreglo:** cambia el eyebrow a `Robert Caraballo · Desarrollo de producto` (o añade el rol junto al nombre en el H2 del perfil). Mantén el H1 eslogan: no hace falta degradarlo.

### M4 · `lastmod` del sitemap = hora del build

- **Dónde:** `src/pages/sitemap.xml.ts:14` (`new Date().toISOString()`), `:32`.
- **Impacto:** cada deploy declara que ambas URLs cambiaron, aunque el contenido sea idéntico. Google usa `lastmod` para priorizar recrawl; si es poco fiable, lo ignora.
- **Arreglo:** elimina `<lastmod>` (no es obligatorio) o derívalo de la fecha del último commit que toque copy (`git log -1 --format=%cI -- src/pages/_contexts`). En CF Pages puedes pasarlo como variable de entorno de build.

### M5 · Meta descripciones por encima del corte típico

- **Dónde:** `src/pages/_contexts/home/index/i18n.ts:66-67` (ES 172 caracteres), EN 162.
- **Impacto:** Google trunca por ancho (~155–160); el final ("…con foco en entrega, claridad y resultados") puede desaparecer.
- **Arreglo:** recorta a ≤155 manteniendo nombre + rol + propuesta. Ej.: "Portafolio de Robert Caraballo, desarrollador web: casi cinco años llevando productos de la idea a producción con equipos y clientes." (128).

### M6 · El correo de contacto desaparece del HTML renderizado

- **Dónde:** Cloudflare **Email Address Obfuscation** (activo en el edge) + `public/_headers`/`robots.txt` con `Disallow: /cdn-cgi/`.
- **Impacto:** el HTML servido no contiene el correo, sino `[email&#160;protected]` y un enlace `/cdn-cgi/l/email-protection`. Google renderiza un placeholder; además intenta cargar `email-decode.min.js` desde una ruta que tu propio `robots.txt` bloquea. El JSON-LD sí lleva el correo en claro (incoherencia).
- **Evidencia:** grep del HTML en vivo (`__cf_email__`, `email-protection`), `robots.txt:7`.
- **Arreglo:** desactiva Email Address Obfuscation en Cloudflare (Scrape Shield). El correo ya es público en el JSON-LD; no protege nada y sí ensucia la señal de contacto.

---

## Bajos

### B1 · Reflow forzado y CSS bloqueante (rendimiento ya bueno)

- **Dónde:** bundle `Page.astro…js` (medición de las láminas en `Page.astro`), 2 hojas CSS (6 KB + 11 KB) en `<head>`.
- **Evidencia:** Lighthouse `forced-reflow-insight` 87 ms; `render-blocking-insight` score 0.5.
- **Acción:** opcional. LCP 1.7 s / CLS 0 ya cumplen. Si se toca, medir en `requestAnimationFrame` y agrupar lecturas de layout; no es prioritario.

### B2 · `/og/*` sin caché larga

- **Dónde:** `public/_headers`.
- **Acción:** añadir `Cache-Control: public, max-age=31536000, immutable` para `/og/*`.

### B3 · Código y configuración muertos

- **Dónde:** `functions/api/contact.js` (ningún formulario lo llama; el POST en vivo devuelve 503), `vercel.json` (el hosting es Cloudflare Pages).
- **Acción:** decidir si se elimina la función (y la dependencia `resend`) o se cablea el formulario; borrar `vercel.json` o documentar que es inerte. No afecta SEO, pero confunde la operación.

### B4 · `llms.txt` / IndexNow (opcionales)

- No hay `llms.txt` (404). La skill lo considera opcional: no lo añadas sólo por el score. `IndexNow` sí ayuda a Bing a descubrir cambios antes; requiere una key en `public/`.

---

## Plan de correcciones

### P0 — desbloquear la indexación (esta semana)

- [ ] **Añadir el apex como custom domain en Cloudflare Pages** y `www` como alias. Verificar `https://trebor-dev.com/` → 200 y `https://www.trebor-dev.com/` → 301 al apex. _(C1)_
- [ ] **Redirect Rule `www → apex`** (301) si Pages no la crea sola. _(C1)_
- [ ] **Verificar la propiedad de dominio en Search Console con TXT** (no necesita que el apex resuelva) y **Bing Webmaster**. _(C2)_
- [ ] **Eliminar `src/pages/es/index.astro`** y dejar `_redirects` en sintaxis CF (`/es/* / 301`) + Redirect Rule de edge. Verificar `/es/` y `/es/perfil` → 301. _(A1)_
- [ ] **Enviar `sitemap.xml`** en GSC y pedir indexación de `/` y `/en/`. _(C2)_

**Criterio de salida:** los cuatro curls de verificación pasan; GSC muestra "Sitemap leído" y las dos URLs "Indexación solicitada".

### P1 — consistencia de entidad y compartidos (este sprint)

- [ ] Decidir marca: **Robert Caraballo** visible, **Trebor** alias. Ajustar `PUBLIC_SITE_NAME`, `WebSite.alternateName`, `og:site_name`, 404 y `PRODUCT.md`. _(A2)_
- [ ] **Regenerar `og/es.jpg` y `og/en.jpg`** con el copy y la cabecera actuales; validar con un preview de tarjeta. _(A3)_
- [ ] **Foto real** + `alt` con nombre y rol; renombrar el archivo. _(A4)_
- [ ] **Allow-list de Cloudflare Insights en la CSP** y verificar que llegan datos. _(A5)_
- [ ] **Enlace de idioma en el pie** (`/` ↔ `/en/`). _(M1)_

### P2 — entidad y keywords (próximo sprint)

- [ ] Enriquecer `Person`: `description`, `worksFor`, `hasOccupation`, `addressCountry` (si procede), `sameAs` completo. _(M2)_
- [ ] **GitHub**: nombre visible "Robert Caraballo", website `https://trebor-dev.com`, bio con rol. **LinkedIn**: añadir el sitio. _(M2 — mayor palanca off-site)_
- [ ] Nombre/rol en el eyebrow del hero. _(M3)_
- [ ] `lastmod` honesto o eliminado. _(M4)_
- [ ] Descripciones ≤155 caracteres. _(M5)_
- [ ] Desactivar la ofuscación de correo de Cloudflare. _(M6)_

### P3 — higiene

- [ ] Caché de `/og/*`. _(B2)_
- [ ] Decidir sobre `functions/api/contact.js` y `vercel.json`. _(B3)_
- [ ] Reflow/CSS sólo si quieres bajar de LCP 1.7 s; hoy no es un problema. _(B1)_
- [ ] Opcional: `IndexNow`; `llms.txt` sólo si aporta algo real. _(B4)_

---

## Qué esperar (expectativas honestas)

- **Consulta por tu nombre ("Robert Caraballo", "Robert Caraballo desarrollador"):** es una consulta de marca con poca competencia. Con el apex resolviendo, GSC verificado y sitemap leído, el sitio puede entrar en primera página; hoy no aparece porque el host canónico no existe y el dominio tiene 10 días. Los competidores actuales son LinkedIn y GitHub: que ambos apunten aquí es parte del trabajo (M2).
- **Consultas genéricas ("desarrollador web portafolio"):** no es realista sin autoridad de dominio, contenido y enlaces. No prometas eso; el copy ya está bien posicionado para consultas de nombre y de nicho ("Astro", "Vue", "accesibilidad", "pagos").
- **Indexación:** un dominio nuevo suele tardar de días a semanas en aparecer; el sitemap acelera el descubrimiento, no garantiza posición.

---

## Verificación

Ejecuta tras cada fase:

```bash
# C1 — el apex vive y www redirige
curl -sSI https://trebor-dev.com/            | head -1          # 200
curl -sSI https://www.trebor-dev.com/        | grep -i location # 301 -> apex

# A1 — el alias español es 301 real
curl -sSI https://trebor-dev.com/es/         | grep -iE 'HTTP/|location'  # 301 -> /
curl -sSI https://trebor-dev.com/es/perfil   | grep -iE 'HTTP/|location'  # 301 -> /perfil

# C2 — rastreo
curl -sS  https://trebor-dev.com/robots.txt  | tail -2
curl -sS  https://trebor-dev.com/sitemap.xml | head -5

# A2/A3 — metadatos y compartidos
curl -sS  https://trebor-dev.com/ | grep -oE '<meta property="og:site_name"[^>]*>'
curl -sS  https://trebor-dev.com/ | grep -oE '<title>[^<]*</title>'
```

Después: `PUBLIC_SITE_URL=https://trebor-dev.com npm run build`, volver a pasar Lighthouse y reauditar en GSC (_Inspección de URL_). Comprobar también `/` y `/en/` renderizados en el navegador, no sólo el HTML fuente.

**Verificado en esta auditoría:** DNS (dos resolvers), estado HTTP, redirecciones, metadatos, JSON-LD, Lighthouse lab (ES/EN + agentic), consola/CSP, indexación y registro. **Pendiente:** datos de campo CrUX (sin tráfico histórico), validación manual de accesibilidad y preview real de las tarjetas OG en cada red.

---

## Anexo · Archivos clave

| Archivo                                     | Qué controla                                          |
| ------------------------------------------- | ----------------------------------------------------- |
| `astro.config.mjs:42`                       | `site` / `PUBLIC_SITE_URL` del build                  |
| `src/config/env.ts:11-36`                   | normalización y guardas del host (rechaza `www`)      |
| `src/config/site.ts:17-27`                  | marca, autor, selector de idioma                      |
| `src/infra/layouts/BaseLayout.astro:38-183` | canonical, hreflang, OG, Twitter, JSON-LD             |
| `src/pages/sitemap.xml.ts`                  | sitemap (2 URLs, `lastmod` de build)                  |
| `src/pages/robots.txt.ts`                   | robots + referencia al sitemap                        |
| `src/pages/es/index.astro`                  | fallback `noindex` + meta-refresh de `/es/`           |
| `public/_redirects`                         | alias `/es/*` (sintaxis a corregir)                   |
| `public/_headers`                           | CSP, HSTS y caché de `_astro`                         |
| `public/og/{es,en}.jpg`                     | tarjetas sociales (desactualizadas)                   |
| `src/pages/_contexts/home/index/i18n.ts`    | todo el copy ES/EN (H1, meta, alt, keywords)          |
| `docs/decisions/0006-…`                     | decisión apex canónico (hoy incumplida en producción) |
