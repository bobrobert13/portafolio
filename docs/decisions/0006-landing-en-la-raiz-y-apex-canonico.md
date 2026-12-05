# ADR-0006: Landing en la raíz y apex canónico

> Nota editorial (2026-12-05): ADR-0009 reemplaza la parte bilingüe de este
> ADR —mueren `/en/`, el alias `/es/`, `localePath`, `prefixDefaultLocale`,
> el sitemap `/` + `/en/` y `x-default`—. Siguen vigentes el apex canónico
> y el 301 de `www` al apex. El cuerpo siguiente se conserva como historia.

## Estado

Reemplazado por ADR-0009 (2026-12-05) en la parte bilingüe; el apex canónico y el 301 de `www` al apex siguen vigentes.

## Fecha

2026-11-30

## Contexto

El sitio se sirve desde Cloudflare Pages. El `canonical`, `hreflang`, sitemap y
`og:url` apuntaban a `https://trebor-dev.com`, pero el apex no resolvía y
devolvía 525; la única copia accesible era `www`, que redirigía a `/es/` con un
302 y canonizaba al apex roto. La raíz `/` era un `noindex` con meta refresh. El
objetivo es indexar la landing desde `trebor-dev.com` y consolidar una sola URL
por idioma.

## Decisión

- El español se sirve en `/`; el inglés en `/en/`.
- `/es/` es un alias permanente 301 hacia `/`; no es una segunda página.
- El host canónico es el apex `https://trebor-dev.com`; `www` redirige 301 al
  apex.
- `PUBLIC_SITE_URL` es el apex y el build rechaza `www` y rutas.
- `canonical`, `hreflang`, `og:url`, sitemap y `robots.txt` usan solo el apex.
- `localePath('es')` devuelve `/`; `localePath('en', path)` devuelve `/en/...`.

## Alternativas consideradas

### Mantener `/es/` como canónica

- Pros: no cambia routing ni enlaces; menos trabajo.
- Contras: la raíz no se indexa y el 302 no consolida señales.
- Rechazada: el objetivo es la raíz.

### Usar `www` como canónica

- Pros: funciona hoy y evita tocar el apex.
- Contras: separa la marca y el DNS; el dominio raíz seguiría roto.
- Rechazada: la marca y el dominio objetivo son el apex.

### Solo meta refresh en `/`

- Pros: simple y estático.
- Contras: no es un 301, no consolida señales y no es fiable para todos los
  rastreadores.
- Rechazada como mecanismo principal; queda solo como fallback para hosts sin
  `_redirects`.

## Consecuencias

- `astro.config.mjs` usa `prefixDefaultLocale: false`.
- `src/pages/index.astro` monta la landing española; `src/pages/en/index.astro`
  monta la inglesa; `src/pages/es/index.astro` es un fallback `noindex` con meta
  refresh hacia `/`.
- `public/_redirects` y `vercel.json` emiten 301 de `/es/` a `/`; Cloudflare
  emite el 301 de `www` al apex.
- El sitemap lista `/` y `/en/`; `x-default` apunta a `/`.
- ADR-0003 queda reemplazado. La objeción original (“dos esquemas y contenido
  duplicado”) no aplica: solo hay un esquema canónico y `/es/` es un redirect.
- Añadir una página exige una ruta por defecto en `src/pages/<page>/` y una ruta
  en `en/`; no se crea un archivo en `es/`.
