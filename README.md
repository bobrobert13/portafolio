# trebor-portfolio

Portafolio personal bilingüe (español por defecto, inglés) construido con Astro.
El sitio se genera por completo en el build y se sirve como archivos estáticos: no
hay servidor de aplicación ni base de datos.

## Inicio rápido

```sh
npm install
cp .env.example .env   # necesario para el build de producción
npm run dev            # http://localhost:4321
```

Abre `/` (español) o `/en/` (inglés). `/es/` redirige a `/`.

## Comandos

| Comando | Acción |
|---|---|
| `npm install` | Instalar dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Build estático en `dist/` (requiere `PUBLIC_SITE_URL`) |
| `npm run preview` | Servir el build |
| `npm run astro -- <cmd>` | Cualquier comando del CLI de Astro |

Requiere Node `>=22.23.4`.

## Skills

Las skills de auditoría (calidad web, accesibilidad y seguridad) viven en
`.agents/skills/` y están fijadas en `skills-lock.json`. `AGENTS.md` describe
cuándo usar cada una y el flujo de auditoría.

## Stack

- Astro `^7.4.8` con `output: 'static'`
- Vue 3 vía `@astrojs/vue`, sin directivas `client:*`
- TypeScript estricto, alias `@/*` → `src/*`
- Tailwind CSS 4 vía `@tailwindcss/vite`, configurado en CSS
- Sin content collections, router, Pinia ni librería i18n

## Estructura

```
src/
├── config/                  # entorno tipado, locales, sitio y rutas
├── i18n/                    # chrome compartido (t()) y helpers de URL
├── infra/                   # componentes, layout, scripts y estilos
└── pages/
    ├── index.astro          # / (landing en español)
    ├── en/                  # cableado de rutas en inglés
    ├── es/index.astro       # /es/ → / (alias 301 / fallback)
    └── _contexts/           # slices de página, fuera del router
        └── home/index/      # Page.astro, sections/ e i18n.ts
```

Los slices de página viven bajo `src/pages/_contexts/`. Los archivos de
`src/pages/` (raíz) y `src/pages/en/` solo importan el slice y le pasan el locale.
`src/infra/` no importa páginas; un componente usado por un solo slice vive en ese
slice.

## Arquitectura

El diseño completo —capas, reglas de dependencia, renderizado, i18n, tokens,
configuración, degradación y verificación— está en
[`docs/system-design.md`](docs/system-design.md).

Las decisiones y sus alternativas están en
[`docs/decisions/`](docs/decisions/):

- [0001 — Astro estático con Vue solo en build](docs/decisions/0001-astro-estatico-vue-sin-hidratacion.md)
- [0002 — Contextos delimitados y slices verticales](docs/decisions/0002-contextos-y-slices.md)
- [0003 — Rutas con prefijo de locale](docs/decisions/0003-rutas-con-prefijo-de-locale.md)
- [0004 — Mejora progresiva y cero hidratación](docs/decisions/0004-progressive-enhancement.md)
- [0005 — Tailwind 4 CSS-first con tokens](docs/decisions/0005-tokens-css-first.md)
- [0006 — Landing en la raíz y apex canónico](docs/decisions/0006-landing-en-la-raiz-y-apex-canonico.md)

La referencia visual medida está en
[`docs/visual-reference.md`](docs/visual-reference.md).

## Entorno

Todas las variables son públicas y se resuelven en el build:

| Variable | Uso |
|---|---|
| `PUBLIC_SITE_URL` | URL absoluta para canonical, hreflang, sitemap y OG. Obligatoria en el build y `https://` en producción |
| `PUBLIC_SITE_NAME` | Marca mostrada en cabecera, pie, `og:site_name` y `WebSite` |
| `PUBLIC_CONTACT_EMAIL` | Enlaces `mailto:` y formulario; sin ella, los CTAs van a `#contacto` |

Se declaran en `astro.config.mjs`, se documentan en `.env.example` y se consumen
desde `@/config`; nunca directamente desde `import.meta.env`. El nombre de la
persona (`site.author`) vive en `src/config/site.ts`.

## Verificación

```sh
PUBLIC_SITE_URL=https://trebor-dev.com npm run build
```

En PowerShell: `$env:PUBLIC_SITE_URL='https://trebor-dev.com'; npm run build`.

Después revisa `/`, `/en/` y el fallback `/es/` en el servidor de desarrollo.
Comprueba también que
`dist/robots.txt`, `dist/sitemap.xml`, `dist/404.html` y `dist/og/{es,en}.jpg`
existen, y que el JSON-LD del HTML parsea. No hay CI, tests, linter ni
`astro check`; el build es la validación. El HTML construido no debe contener
scripts de hidratación de Vue.

## Despliegue

- `public/_headers` y `public/_redirects` cubren Netlify y Cloudflare Pages.
- `vercel.json` cubre Vercel (redirects de `/es/`, cabeceras y cache).
- En nginx hay que replicar esas cabeceras y el 301 de `/es/` a `/`; el salto de
  `www` al apex es una Redirect Rule de Cloudflare.
