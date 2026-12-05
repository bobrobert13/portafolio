# ADR-0009: Sitio en un solo idioma

## Estado

Aceptado

## Fecha

2026-12-05

## Contexto

El sitio se servía en español (`/`) e inglés (`/en/`), con `/es/` como alias
301 hacia `/`. El coste de cada cambio era doble: cada sección del home
recibía `lang`, el copy vivía en mapas `Record<Locale, Copy>`, `BaseLayout`
escribía `hreflang` alternates y `x-default`, y el sitemap listaba cada URL
dos veces. El conmutador de idioma llevaba oculto
(`site.showLocaleSwitcher: false`) y la versión inglesa no tenía revisión
activa. Mantener el inglés duplicaba el trabajo de edición y verificación sin
un uso que lo justificara.

## Decisión

- El sitio tiene un solo idioma: español. No existen rutas `/en/` ni `/es/`;
  la raíz `/` es la única página.
- Se elimina el enrutado i18n de `astro.config.mjs`; Astro no recibe
  configuración de locales.
- Se eliminan `locales`, `defaultLocale` y `Locale` de `src/config`.
- Desaparecen con ellos `src/i18n/utils.ts` (`localePath`, `alternateLocale`,
  `isLocale`, `getLocaleFromPath`), `LocaleSwitcher.vue` y el composable
  `useI18n`.
- `src/i18n/ui.ts` expone `t(key)` sobre un único diccionario español; el
  `i18n.ts` del slice expone un único `homeCopy` tipado desde el copy español.
- `BaseLayout` escribe solo el canonical: sin `hreflang`, sin `x-default` y
  sin `og:locale:alternate` (`og:locale` es `es_ES` fijo). La única tarjeta OG
  es `public/og/es.jpg`.
- El sitemap lista una URL por ruta. Se eliminan `public/_redirects` y los
  redirects de `/es` en `vercel.json`: la web ya no necesita esas reglas.
- `Page.astro`, las secciones, `ChatBubble` y las páginas de prototipos ya no
  reciben `lang` ni `locale`.

## Alternativas consideradas

### Mantener el inglés construido pero sin conmutador

- Pros: no se borra copy; el sitemap conserva `/en/`.
- Contras: cada cambio de copy y cada verificación siguen siendo dobles, para
  un contenido sin revisión y sin punto de entrada visible.
- Rechazada: el coste lo pagaba cada cambio futuro.

### Detección de idioma por cabecera con redirección

- Pros: el visitante caería en su idioma sin elegir.
- Contras: exige lógica de servidor o funciones edge; el sitio es un
  directorio de archivos; complica canonical y cacheo.
- Rechazada: el requisito es un sitio estático de archivos.

## Consecuencias

- Añadir una página exige el slice con su `Page.astro`, `sections/` e
  `i18n.ts`, más la ruta en `src/pages/<page>/` (y la clave en `site.routes`
  si aplica). No hay árbol `en/` que replicar.
- ADR-0006 queda reemplazado en su parte bilingüe; el apex canónico y el 301
  de `www` al apex siguen vigentes.
- Las URLs `/en/` y `/es/` ya existentes devuelven 404 directo, sin redirect
  ni gone: el sitio es un directorio de archivos estáticos y el inglés no
  tenía revisión activa. El canonical es `/`.
- Si el inglés vuelve a justificarse, será una decisión nueva con ADR propio,
  no una reversión parcial.
