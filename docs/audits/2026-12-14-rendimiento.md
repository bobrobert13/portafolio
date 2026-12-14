# Auditoría de rendimiento — Core Web Vitals

**Fecha:** 2026-12-14 · **Alcance:** `/` y `404.html` en build local (`http://127.0.0.1:4321/`) y producción (`https://www.trebor-dev.com/`), móvil y escritorio.
**Método:** Lighthouse 13.8.0 (`npx lighthouse`, Chrome 158 headless, `--chrome-flags="--headless=new --no-sandbox --disable-gpu"`), 3 pasadas por escenario en `/` y mediana; 2 pasadas en `404.html` local; 1 pasada en `/404` de producción. `curl` para headers/compresión/caché, build local con `PUBLIC_SITE_URL=https://trebor-dev.com npm run build`, revisión de fuente.
**Entorno:** Windows, Node 24.5.0, Chrome 158.0.8127.108, Astro 7.4.8, Lighthouse 13.8.0. Throttling simulado de Lighthouse (móvil por defecto; escritorio con `--preset=desktop`).
**Fuera de alcance / no verificado:** datos de campo CrUX (sin tráfico histórico accesible), red móvil real, INP de campo, prueba de carga y dispositivo físico.

---

## Resumen ejecutivo

1. **Rendimiento de laboratorio alto:** producción móvil **98**, escritorio **100**; local móvil **99**, escritorio **100**. LCP mediano 1,78 s en producción móvil y 1,06 s en local móvil; CLS **0** en todos los escenarios; TBT mediano 0 ms en producción móvil (una pasada 101 ms) y 92 ms en local móvil.
2. **El mayor problema medido no es de código:** en producción Lighthouse registra **errores de consola/CSP** porque Cloudflare inyecta `static.cloudflareinsights.com/beacon.min.js` y la CSP de `public/_headers:8` lo bloquea. Baja Best Practices a **92** y deja sin analítica (REN-1, #17).
3. **Oportunidad real de JS propio:** reflow forzado de **56–66 ms** en local desde el script de hojas `Page.astro` (REN-2, #18).
4. **Caché mejorable:** `/_astro/*` ya es inmutable, pero `/og/*`, `/fonts/*` e `/img/*` salen con `max-age=14400` (4 h) (REN-3, #19).
5. **Terceros bajo control:** Tawk no se carga al abrir la página; se inyecta solo al pulsar la burbuja. El único recurso de terceros en carga inicial es el `email-decode.min.js` que añade Cloudflare (transversal con SEO-3, #8).
6. **Peso total:** ~170 KB móvil local / ~180 KB móvil producción / ~177 KB escritorio local; las fuentes autoalojadas son ~124 KB (70 %) y el HTML ~21 KB con compresión Brotli. Los logos pesan 0,8–4,5 KB WebP.

---

## Métricas por escenario (mediana)

| Escenario                        | Perf    | A11y | BP     | SEO | FCP        | LCP        | TBT    | CLS | Speed Index | Peso total |
| -------------------------------- | ------- | ---- | ------ | --- | ---------- | ---------- | ------ | --- | ----------- | ---------- |
| Local `/` móvil (3)              | **99**  | 95   | 100    | 100 | 1 055,8 ms | 1 055,8 ms | 92 ms  | 0   | 1 055,8 ms  | 170 041 B  |
| Local `/` escritorio (3)         | **100** | 92   | 100    | 100 | 321,6 ms   | 321,6 ms   | 0 ms   | 0   | 341,6 ms    | 177 230 B  |
| Producción `/` móvil (3)         | **98**  | 95   | **92** | 100 | 1 781,3 ms | 1 781,3 ms | 0 ms*  | 0   | 2 204,2 ms  | 180 307 B  |
| Producción `/` escritorio (3)    | **100** | 92   | **92** | 100 | 476,9 ms   | 476,9 ms   | 0 ms   | 0   | 819,3 ms    | 191 664 B  |
| Local `/404.html` móvil (2)      | **100** | 100  | 100    | 63† | 752,9 ms   | 752,9 ms   | 3,9 ms | 0   | 752,9 ms    | 140 970 B  |
| Local `/404.html` escritorio (2) | **100** | 100  | 100    | 63† | 203,2 ms   | 203,2 ms   | 0 ms   | 0   | 203,2 ms    | 140 970 B  |
| Producción `/404` móvil (1)      | **99**  | 100  | **92** | 63† | —          | —          | —      | —   | —           | —          |
| Producción `/404` escritorio (1) | **100** | 100  | **92** | 63† | —          | —          | —      | —   | —           | —          |

\* TBT de las 3 pasadas producción móvil: 0, 101, 0 ms; mediana 0 ms. No es un fallo estable.
† SEO 63 esperado: la página 404 lleva `noindex`. No es un problema de rendimiento.
Producción `/no-existe` devuelve 404 y Lighthouse rechaza auditarlo (`ERRORED_DOCUMENT_REQUEST`, status 404); por eso la página 404 de producción se auditó en `/404`, que sirve el mismo HTML con 200 (y `/404.html` redirige 308 a `/404`). El 404 local se auditó en `/404.html`.

### Elemento LCP y fases

- **Producción móvil:** el LCP es el párrafo lead del hero (`div.hero-copy > div.grid > div.flex > p…`), texto. Desglose Lighthouse: TTFB 1 616 ms + element render delay 261 ms. `document-latency-insight`: respuesta de servidor observada 1 415 ms, compresión sí, sin redirecciones.
- **Local móvil:** LCP = FCP ≈ 1 056 ms; sin latencia de red relevante (TTFB local ~26 ms en el árbol de red).
- **Local escritorio:** LCP = FCP ≈ 322 ms.
- **Producción escritorio:** LCP = FCP ≈ 477 ms.
- No hay imagen LCP ni portada; el hero es tipografía. `public/og/es.jpg` no se pide al cargar la página.

### Peso y peticiones (producción móvil, 1 pasada)

| Recurso                                                       | Peticiones       | Transferencia                              |
| ------------------------------------------------------------- | ---------------- | ------------------------------------------ |
| Total                                                         | 12               | ~177–180 KB                                |
| Fuentes (`archivo-latin.woff2`, `jetbrains-mono-latin.woff2`) | 2                | 123,8 KB                                   |
| Documento HTML                                                | 1                | 21,2 KB (Brotli; 97,9 KB sin comprimir)    |
| CSS (`index`, `BaseButton`)                                   | 2                | 17,9 KB (6,4 + 11,5 KB)                    |
| Imágenes (logos WebP + favicon)                               | 3                | 7,7 KB                                     |
| Scripts (Page chunk + inline + email-decode)                  | 3                | 5,0 KB                                     |
| Otros                                                         | 1                | 1,7 KB                                     |
| Terceros en carga inicial                                     | 1 (email-decode) | 0 KB bloqueado si no carga; ~1 KB si carga |

- JS propio: `Page.astro…js` 7 267 B sin comprimir / ~4 KB transfer; scripts inline pequeños (tema, menú, citas, chat, tools, cascadas). Cero hidratación Vue (`prune-unused-client.mjs` eliminó el chunk `client.*.js` no usado).
- Imágenes: logos `/_astro/*.webp` de 770 B a 4 530 B; `favicon.ico` 1 815 B; `apple-touch-icon.png` 2 263 B; `public/og/es.jpg` 61 783 B (1200×630) solo para compartidos.
- Compresión: `Content-Encoding: br` en HTML; `Vary: accept-encoding`.
- Caché: `/_astro/*` → `Cache-Control: public, max-age=31536000, immutable`; `/` → `public, max-age=0, must-revalidate`; `/og/es.jpg`, `/fonts/*`, `/img/logos/*` → `public, max-age=14400, must-revalidate` (4 h).

---

## Hallazgos

### REN-1 · La CSP bloquea Cloudflare Insights: consola con errores, BP 92 y cero analítica (Medio/alto)

- **Ticket:** [#17](https://github.com/bobrobert13/portafolio/issues/17) (transversal con SEO; ver `2026-12-14-seo.md`, SEO-10).
- **Dónde:** `public/_headers:8` (`script-src` sin `static.cloudflareinsights.com`; `connect-src` sin `cloudflareinsights.com`).
- **Evidencia:** Lighthouse producción móvil y escritorio (3/3 pasadas): BP 92; `errors-in-console` con el mensaje de bloqueo de `https://static.cloudflareinsights.com/beacon.min.js/vce701823…` por `script-src`; `inspector-issues` tipo «Content security policy». Local sin CSP (preview) no reproduce el error.
- **Impacto:** errores en consola, penalización de Best Practices, y la analítica de Cloudflare no recoge datos aunque Cloudflare sí inyecta el script.
- **Propuesta:** elegir entre añadir `https://static.cloudflareinsights.com` a `script-src` y `https://cloudflareinsights.com` a `connect-src`, o desactivar Web Analytics en Cloudflare. No ampliar la CSP con orígenes que no se usen.
- **Criterio de aceptación:** Lighthouse producción móvil/escritorio sin `errors-in-console` ni `inspector-issues`; BP 100 en producción; si se mantiene analytics, llegan datos y no hay orígenes extra.

### REN-2 · Reflow forzado en el script de hojas (Bajo)

- **Ticket:** [#18](https://github.com/bobrobert13/portafolio/issues/18).
- **Dónde:** `src/pages/_contexts/home/index/Page.astro:109-118` (medición de todas las hojas en `measure()`), `:167-209` (paint y escritura de `--drift`/`--fade`), `:323-327` (ResizeObserver que invalida y vuelve a medir), `:376-385` (load).
- **Evidencia:** `forced-reflow-insight` score 0 en local móvil (65,9 ms en `Page.astro_astro_type_script_index_0_lang._B3fx5rY.js`) y escritorio (56,5 ms + 4,1 ms en el mismo chunk). En producción el insight no aparece como fallo en las pasadas; el perfil local móvil queda en 99 con TBT 92 ms.
- **Impacto:** trabajo de layout en el hilo principal al cargar y en cambios de tamaño; pequeño (no rompe CWV), pero es la mayor oportunidad de JS propio.
- **Propuesta:** agrupar lecturas/escrituras por frame, cachear alturas por layout y no medir todas las hojas si solo cambia una; mover la medición inicial tras fuentes a `requestAnimationFrame`; evitar invalidar en cada cambio del ResizeObserver si el tamaño no cambió.
- **Criterio de aceptación:** `forced-reflow-insight` desaparece o <10 ms en Lighthouse local móvil/escritorio; contador, anclas, hash y Proyectos siguen funcionando; Perf mobile local ≥98 y CLS 0; `npm run verify` en verde.

### REN-3 · Caché corta en `/og/*`, `/fonts/*` e `/img/*` (Bajo)

- **Ticket:** [#19](https://github.com/bobrobert13/portafolio/issues/19).
- **Dónde:** `public/_headers:10-11` solo declara `/_astro/*`.
- **Evidencia:** `curl -I` de `https://www.trebor-dev.com/og/es.jpg`, `/fonts/archivo-latin.woff2` y `/fonts/jetbrains-mono-latin.woff2` → `Cache-Control: public, max-age=14400, must-revalidate`; `/og/es.jpg` 61 783 B; fuentes 90 104 + 31 432 B. `cache-insight` de Lighthouse solo marca `email-decode.min.js` (porque su TTL es de ~2 días y no controlamos la cabecera), pero la caché de 4 h es innecesariamente corta para recursos estables.
- **Propuesta:** reglas en `public/_headers` para `/og/*` e `/img/*` con caché larga (`public, max-age=31536000, immutable` si el asset no se sobrescribe sin cambiar nombre) y `/fonts/*` con caché larga o nombres versionados si se quiere `immutable`.
- **Criterio de aceptación:** `curl -I` de `/og/es.jpg`, `/fonts/archivo-latin.woff2` y `/img/logos/forochats.svg` devuelve la nueva caché; fuentes e imágenes siguen cargando; `npm run verify` en verde.

### REN-4 · Script `email-decode.min.js` de Cloudflare (transversal con SEO)

- **Ticket:** [#8](https://github.com/bobrobert13/portafolio/issues/8) (SEO-3).
- **Evidencia:** aparece en `render-blocking-insight` de producción (995 B, ~1 KB) y añade una petición de terceros en carga inicial; también en `cache-insight` con TTL ~2 días. No es un recurso propio y desaparece al desactivar Email Address Obfuscation en Cloudflare.
- **Propuesta:** desactivar la ofuscación (ver SEO-3); no requiere cambio de código.

---

## Mejoras opcionales y descartes

| Punto                                                  | Evidencia                                                                                                                                                              | Decisión / motivo                                                                                                                                                                                                                                               |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CSS bloqueante (2 hojas en `<head>`)                   | `render-blocking-insight`: local móvil estima 280 ms (CSS 5,3 + 10,4 KB transfer); local escritorio 40 ms; producción móvil 70 ms; producción escritorio score 0,5.    | **Sin ticket (opcional).** Las hojas son pequeñas (17,9 KB transfer en prod combinadas), LCP/CLS cumplen y el ahorro estimado en producción es de ~70 ms móvil. Inline crítico duplicaría CSS; revisar si el perfil baja de 95 o si se añade JS. Antiguo B1.    |
| Peso y preload de fuentes                              | 123,8 KB (70 % del total); Archivo 91,3 KB + JetBrains Mono 32,6 KB transfer; ambas con `<link rel=preload>`.                                                          | **Sin ticket (opcional).** Autoalojadas, sin petición a terceros; LCP es texto y local móvil LCP 1,06 s. Reducir subset necesitaría tooling/dependencia no autorizada; medir campo antes.                                                                       |
| TTFB alto en producción móvil                          | Lighthouse producción móvil: TTFB 1 616 ms y `document-latency-insight` 1 415 ms de respuesta del servidor; local TTFB ~26 ms.                                         | **Observación sin ticket.** Coincide con throttling simulado de Lighthouse y red del entorno; sin CrUX ni PageSpeed Insights de campo no se puede atribuir al hosting. Medir en PageSpeed Insights/otras ubicaciones antes de tocar caché de HTML o Cloudflare. |
| `cache-insight` de `email-decode.min.js`               | TTL ~172 796 000 ms (~2 días), 995 B.                                                                                                                                  | Se resuelve con REN-4/SEO-3 (#8); no es caché propia.                                                                                                                                                                                                           |
| HTML sin caché de borde (`max-age=0, must-revalidate`) | Header de `/`: `Cache-Control: public, max-age=0, must-revalidate`, `cf-cache-status: DYNAMIC`.                                                                        | **Sin ticket.** HTML estático mutable; `max-age=0` es razonable para no servir versiones viejas. Revisable solo si el TTFB de campo lo justifica (ver fila anterior).                                                                                           |
| Datos de campo CrUX / INP                              | Sin tráfico histórico accesible en esta auditoría.                                                                                                                     | **No inventar.** El INP de campo queda pendiente; en laboratorio no se midió INP directamente, se revisaron interacciones funcionales y TBT.                                                                                                                    |
| Tawk.to                                                | No hay script de Tawk antes del clic en la burbuja; se inyecta `embed.tawk.to` solo al pulsar. En headless la carga falló y se mostró el fallback de error con correo. | **Cumple la carga diferida.** El coste de Tawk no afecta a la carga inicial; verificar en navegador real que el widget carga y que su CSP está permitida (ya está en `script-src`, `frame-src`, `connect-src`).                                                 |
| Antiguo B3 (`functions/api/contact`, `vercel.json`)    | `vercel.json` ya no existe; `functions/api/contact.js` y `resend` siguen en el repo, sin formulario que los llame y `/api/contact` devuelve 404 en producción.         | **Fuera de rendimiento** (no se carga en el navegador). Decisión de producto anotada en el informe SEO; no se crea ticket de rendimiento.                                                                                                                       |

---

## Mapa de hallazgos → tickets / descartes

| ID                                                          | Severidad                    | Ticket                                                           |
| ----------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------- |
| REN-1 CSP / Cloudflare Insights                             | Medio/alto                   | [#17](https://github.com/bobrobert13/portafolio/issues/17)       |
| REN-2 Reflow forzado `Page.astro`                           | Bajo                         | [#18](https://github.com/bobrobert13/portafolio/issues/18)       |
| REN-3 Caché `/og`, `/fonts`, `/img`                         | Bajo                         | [#19](https://github.com/bobrobert13/portafolio/issues/19)       |
| REN-4 `email-decode.min.js`                                 | Transversal                  | [#8](https://github.com/bobrobert13/portafolio/issues/8) (SEO-3) |
| CSS bloqueante, peso de fuentes, TTFB, caché HTML, CrUX/INP | Opcionales / no concluyentes | Descartados o pendientes de campo; ver tabla anterior            |

---

## Plan priorizado

1. **P1 (consola/analítica y Best Practices):** REN-1 (#17).
2. **P2 (JS propio):** REN-2 (#18).
3. **P3 (caché de estáticos):** REN-3 (#19) y REN-4 (#8).
4. **Opcional / a medir:** CSS bloqueante, fuentes y TTFB de producción; no tocar sin datos de campo o re-medición.

---

## Verificación

```bash
# Build y preview local
PUBLIC_SITE_URL=https://trebor-dev.com npm run build
npm run preview

# Lighthouse (3 pasadas y mediana; ejemplo)
CHROME_PATH='C:/Program Files/Google/Chrome/Application/chrome.exe' \
npx lighthouse http://127.0.0.1:4321/ --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=/tmp/lh-local-mobile.json --quiet \
  --chrome-flags="--headless=new --no-sandbox --disable-gpu"

# Producción (el error de CSP debe desaparecer y BP debe subir a 100)
curl -sSI https://www.trebor-dev.com/ | tr -d '\r' | grep -i '^content-security-policy'
curl -sSI https://www.trebor-dev.com/og/es.jpg | tr -d '\r' | grep -i '^cache-control'
curl -sSI https://www.trebor-dev.com/fonts/archivo-latin.woff2 | tr -d '\r' | grep -i '^cache-control'
```

Tras REN-1, re-medir producción móvil/escritorio y comprobar `errors-in-console`/`inspector-issues` vacíos. Tras REN-2, comprobar `forced-reflow-insight` y que anclas/contador siguen funcionando. Tras REN-3, verificar cabeceras de caché. `npm run verify` debe quedar en verde antes de abrir el PR.
