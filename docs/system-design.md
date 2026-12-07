# Diseño del sistema

Estado: vigente. Este documento describe el sistema tal como está construido hoy.
El código es la fuente de verdad; si el texto y el código divergen, el código gana
y este documento se corrige. Las decisiones y sus alternativas viven en
[`docs/decisions/`](./decisions/).

## 1. Resumen

`trebor-portfolio` es un sitio estático en español generado con Astro. El build
produce HTML, CSS y unos pocos scripts; no hay servidor de aplicación, base de
datos, API ni sesión de usuario. La superficie de ejecución se limita a un
navegador que descarga archivos estáticos.

El sistema se organiza en tres capas con una regla de dependencia en un solo
sentido: `pages` (rutas y slices) → `infra` → `config` / `i18n`. La capa `infra`
nunca importa páginas, y la configuración no importa ninguna otra capa.

## 2. Requisitos y restricciones

| Requisito                                     | Consecuencia en el diseño                                    |
| --------------------------------------------- | ------------------------------------------------------------ |
| Salida estática, desplegable en cualquier CDN | `output: 'static'`; todo se prerenderiza en el build         |
| Un solo idioma: español                       | Sin rutas por idioma; copy único en español                  |
| Mínimo JavaScript en el navegador             | Componentes Vue sin `client:*`; sin framework de hidratación |
| Velocidad y contenido como prioridad          | Sin router, sin estado global, sin fuentes remotas           |
| Un solo mantenedor                            | Convenciones explícitas en `AGENTS.md` y en este documento   |
| Node `>=22.23.4`, ESM                         | `"type": "module"`; sin dependencias CommonJS propias        |

Restricciones deliberadas: no hay content collections, Pinia, router, tests ni CI.
Hay linter, formatter y `astro check`, limitados a scripts npm; no se añade más
tooling sin pedirlo.

## 3. Contexto de ejecución

```mermaid
flowchart LR
  source["src/ + public/ + .env"] -->|"npm run build"| dist["dist/ (HTML, CSS, assets)"]
  dist -->|"copia de archivos"| host["Host estático / CDN"]
  host -->|"HTTP GET"| browser["Navegador"]
```

- El entorno (`.env`) se lee **en el build**. Cambiar una variable exige reconstruir.
- El host solo sirve archivos; no ejecuta Node ni resuelve rutas dinámicas.
- El navegador no habla con ningún backend del proyecto.

## 4. Mapa de módulos

```
src/
├── config/                  # superficie única de configuración
│   ├── env.ts               # valores tipados de astro:env/client
│   ├── site.ts              # metadatos del sitio y rutas
│   └── index.ts             # barrel público
├── i18n/
│   └── ui.ts                # cadenas de chrome compartido + t()
├── infra/                   # compartido y agnóstico de contexto
│   ├── components/          # BaseButton.vue, ThemeToggle.astro, ArrowIcon.astro
│   ├── layouts/             # BaseLayout.astro
│   ├── scripts/             # smooth-scroll.ts
│   └── styles/              # global.css y sus capas
└── pages/
    ├── index.astro          # / (landing)
    └── _contexts/           # fuera del router
        └── home/index/
            ├── Page.astro   # raíz del slice: layout + secciones + scripts
            ├── sections/    # secciones privadas del slice
            └── i18n.ts      # copy del home, en español
```

| Módulo                | Responsabilidad                                         | Depende de                                     | No puede importar         |
| --------------------- | ------------------------------------------------------- | ---------------------------------------------- | ------------------------- |
| `src/config`          | Leer entorno y declarar sitio y rutas                   | `astro:env/client`                             | `infra`, `pages`, `i18n`  |
| `src/i18n`            | Chrome compartido en español                            | —                                              | `pages`, `infra`          |
| `src/infra`           | Componentes, layout, estilos y utilidades reutilizables | `config`, `i18n`                               | `pages` (ningún slice)    |
| `src/pages/_contexts` | Composición y copy de una página                        | `infra`, `config`, `i18n`, su propio `i18n.ts` | otros slices              |
| `src/pages` (raíz)    | Cablear una ruta con su slice                           | slice de la página                             | lógica o markup de página |

Reglas duras:

1. `infra` no importa `pages`. Un componente usado por un solo slice vive en el
   slice, no en `infra`.
2. Los archivos de ruta son cableado: importan el slice. Nunca contienen
   markup de página.
3. No hay rutas por idioma: todo vive bajo `/`.
4. Los imports internos usan el alias `@/*`; no hay rutas relativas que suban de
   capa.

```mermaid
flowchart TB
  route["pages/index.astro"] --> slicePage["slice Page.astro"]
  slicePage --> sections["sections/*.astro"]
  slicePage --> layout["infra/layouts/BaseLayout.astro"]
  slicePage --> sliceCopy["slice i18n.ts"]
  sections --> infra["infra/components + scripts"]
  sections --> config["config"]
  sections --> i18n["i18n"]
  sections --> sliceCopy
  layout --> infra
  layout --> config
  layout --> i18n
  infra --> config
  infra --> i18n
  config --> env["astro:env/client"]
```

## 5. Flujo de una página

1. `astro build` evalúa `astro.config.mjs`, que declara el esquema de `astro:env`
   y las integraciones.
2. Astro resuelve cada archivo de `src/pages/` como una ruta.
3. `index.astro` importa `home/index/Page.astro`.
4. `Page.astro` toma `homeCopy`, monta `BaseLayout` y ordena las ocho
   secciones dentro de `.slide-stack`.
5. `BaseLayout` importa `global.css` una sola vez, escribe todo el metadata del
   documento (canonical, Open Graph, Twitter y JSON-LD) y pinta cabecera,
   `main` y pie. Los endpoints de `src/pages/` generan `robots.txt`
   y `sitemap.xml`.
6. Cada sección lee su parte de `homeCopy` y renderiza HTML. No
   recibe datos de red.
7. El resultado se escribe en `dist/`; no queda proceso en ejecución.

## 6. Renderizado e hidratación

Astro renderiza todas las rutas en el build. Los componentes Vue
(`BaseButton.vue`) se ejecutan en el servidor y emiten HTML;
no llevan `client:*`, así que **no se hidratan**. Esto es cero-hidratación, no
cero-JavaScript: el sitio envía scripts pequeños y explícitos.

La tabla enumera las siete piezas de JavaScript por origen. Astro agrupa los
scripts de componentes en un único módulo de página y conserva inline el script de
tema previo al pintado. El chat añade además un script de terceros que solo se
inyecta cuando el visitante abre la burbuja.

| Script                   | Ubicación                         | Se ejecuta                                     | Propósito                                                                                          | Sin JS                                                                       |
| ------------------------ | --------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Tema inicial             | `BaseLayout.astro` (`is:inline`)  | Antes del primer pintado                       | Aplicar `data-theme` guardado                                                                      | Usa `prefers-color-scheme`                                                   |
| Toggle de tema           | `ThemeToggle.astro`               | Al hacer clic                                  | Alternar y persistir tema                                                                          | El botón no cambia nada                                                      |
| Menú móvil               | `BaseLayout.astro`                | Al abrir/cerrar el panel y al cambiar de ancho | Sincroniza `aria-expanded` y la etiqueta del botón; cierra al tocar un enlace o pasar a escritorio | Sin Popover el botón se oculta y los enlaces quedan en flujo                 |
| Scroll y pantallas       | `Page.astro` + `smooth-scroll.ts` | Al navegar y al cargar                         | Glide por tiempo, blur de vista, `--drift`/`--fade`, alturas medidas por hoja, anclas y hash       | Siete pantallas siguen apiladas por CSS; el capítulo de proyectos fluye      |
| Cascada del proceso      | `BuildProcess.astro`              | Al entrar en viewport                          | Dibujar las reglas y revelar las cuatro conversaciones, si se permite motion                       | El proceso queda visible                                                     |
| Cascada del manifiesto   | `Manifesto.astro`                 | Al entrar en viewport                          | Dibujar el eje y revelar las seis estaciones, si se permite motion                                 | El manifiesto queda visible                                                  |
| Entrada del kit          | `Tools.astro`                     | Al entrar en viewport                          | Animación escalonada, si se permite motion                                                         | Las tarjetas quedan visibles                                                 |
| Selector de herramientas | `Tools.astro`                     | Al cambiar radio                               | Selección exclusiva y anuncio del grupo; `hidden="until-found"` cuando existe soporte              | Todos los paneles quedan visibles en flujo                                   |
| Citas                    | `Quotes.astro`                    | Rotación cada 7 s mientras visible             | Cambia cita y anuncia el cambio; pausa por control, foco o pestaña oculta                          | Todas las citas quedan visibles                                              |
| Burbuja de chat          | `ChatBubble.astro`                | Al pulsar la burbuja o el CTA de contacto      | Inyecta Tawk.to, oculta sus lanzadores y abre el panel                                             | El CTA de contacto abre el chat alojado; el correo sigue si está configurado |

La selección de grupo en Herramientas usa radios nativos y CSS `:has()` como estado
inicial y fallback. Los detalles de proyecto se mantienen como `<details>` nativos.

Regla: ningún contenido depende de JavaScript para existir. Sin JS se pierden el
selector de tema, el menú desplegable móvil y el navegador flotante de secciones;
los enlaces del header quedan en flujo. El contenido, los detalles de proyectos,
todos los grupos de herramientas en flujo, el tema del sistema, las pantallas
apiladas y el enlace alojado al chat siguen disponibles.

## 7. Idioma (español, único)

- El sitio tiene un solo idioma: español. No hay `locales`, `defaultLocale`,
  enrutado i18n en `astro.config.mjs` ni rutas `/en/` o `/es/`.
- El chrome (cabecera, pie, accesibilidad) vive en `src/i18n/ui.ts` y se
  resuelve con `t(key)`; el copy de página vive en el `i18n.ts` del slice
  como un único objeto `homeCopy`.
- `BaseLayout` es el único lugar que escribe el canonical; no hay
  alternates `hreflang` ni `x-default`. `og:locale` es `es_ES` fijo.

Añadir una página exige tres cambios coordinados: el slice con su `Page.astro`,
`sections/` e `i18n.ts`; la ruta en `src/pages/<page>/`; y, si aplica, la clave
en `site.routes`.

## 8. Presentación y tokens

- `src/infra/styles/global.css` es la única hoja importada, y solo desde
  `BaseLayout.astro`. Orden: Tailwind, tokens, base, slides, utilidades.
- Los tokens viven en `theme.css` bajo `@theme static`. Generan utilidades
  (`bg-page`, `text-ink`, `border-line`, `rounded-card`) y siguen disponibles como
  variables CSS. Nunca se codifica un color, radio o fuente en un componente.
- El tema claro es el valor por defecto; oscuro se activa por
  `prefers-color-scheme` o por `data-theme` en `<html>`, persistido en
  `localStorage` con el script previo al pintado.
- Sin `tailwind.config.js`: Tailwind 4 se configura en CSS.
- Las utilidades compartidas (`page-container`, `site-frame`, `eyebrow`,
  `skip-link`, `section-glow`, `ambient-field`, `ambient-orb`) viven en
  `utilities.css` como `@utility`. Un valor de un solo uso usa sintaxis arbitraria.
- Las secciones del home forman pantallas apiladas con `position: sticky` y
  `100dvh` en `slides.css`, solo desde `1024 × 720`. Por debajo, el flujo vuelve a
  ser vertical. En resoluciones densas desde `1.5dppx`, las hojas vuelven a flujo
  natural para reducir recortes bajo ampliación. Salvo Proyectos (`slide--tall`),
  que siempre crece con su contenido; sus alturas se miden para contador, drift y
  saltos. El cubrimiento no necesita JavaScript.

## 9. Entorno y configuración

Variables declaradas en `astro.config.mjs`, documentadas en `.env.example` y
reexportadas en `src/config/env.ts`:

| Variable               | Contexto | Obligatoria           | Uso                                                |
| ---------------------- | -------- | --------------------- | -------------------------------------------------- |
| `PUBLIC_SITE_URL`      | cliente  | sí (build)            | `site`, canonical, sitemap, OG                     |
| `PUBLIC_SITE_NAME`     | cliente  | no (default `Trebor`) | Marca en cabecera, pie, `og:site_name` y `WebSite` |
| `PUBLIC_CONTACT_EMAIL` | cliente  | no                    | Enlaces `mailto:` y CTA de contacto                |

El nombre de la persona (`site.author`) no es una variable de entorno: vive en
`src/config/site.ts` y alimenta el título, el `Person` de JSON-LD y el copyright.

Regla de tres sitios: esquema en `astro.config.mjs`, entrada en `.env.example`,
reexportación en `src/config/env.ts`. El consumo es siempre `@/config`, nunca
`import.meta.env` ni `astro:env` desde páginas. Todo lo declarado aquí es público y
termina en el bundle: no admite secretos.

## 10. Build y despliegue

```sh
npm install
npm run build     # genera dist/ con HTML, CSS y assets
npm run preview   # sirve el build localmente
```

- `dist/` es el artefacto completo. El despliegue es copiar ese directorio.
- No hay variables de runtime ni funciones del servidor.
- `PUBLIC_SITE_URL` es obligatoria en el build de producción y debe usar
  `https://`: sin ella, el comando `npm run build` falla antes de generar páginas.
  En desarrollo se usa `http://localhost:4321`.
- El build genera además `dist/robots.txt`, `dist/sitemap.xml`, `dist/404.html`,
  `dist/_headers` y la tarjeta `dist/og/es.jpg`.
- `public/_headers` (Netlify/Cloudflare Pages) define HSTS,
  CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y cache inmutable
  de `_astro/`. La CSP permite Tawk.to solo para el chat (`script-src`,
  `frame-src`, `connect-src`, estilos, fuentes e imágenes); el resto sigue en
  `'self'`. El salto de `www` al apex es una Redirect Rule de Cloudflare.
  nginx necesita equivalentes.
- El hero no carga imágenes ni publica retrato: su retícula es titular a la
  izquierda, lead y CTAs a la derecha, cifras al pie, todo sobre el campo de
  orbes ambientales. Las fuentes se sirven desde `public/`. El favicon es el
  isotipo de la marca en el naranja de acento y sin fondo (`favicon.svg`,
  `favicon.ico`); `apple-touch-icon.png` lleva papel detrás porque iOS descarta
  la transparencia. La única petición a un tercero es el script de Tawk.to, que
  no se carga hasta que el visitante abre la burbuja.
- `dist/`, `.astro/`, `node_modules/` y `graphify-out/` no se versionan. `.env` y
  `.env.production` están en `.gitignore`; `.env.example` sí se versiona.

## 11. Degradación y fallos

| Escenario                            | Comportamiento                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sin JavaScript                       | Todo el contenido y las pantallas apiladas siguen visibles; el capítulo de proyectos se lee completo, sin controles de detalle; el manifiesto aparece completo; el CTA de contacto abre el chat alojado y el enlace `mailto:` sigue; faltan el botón flotante de secciones y la burbuja de chat, pero la cabecera móvil muestra los enlaces vía `<noscript>` |
| Chat no disponible                   | La burbuja muestra el aviso y, si `PUBLIC_CONTACT_EMAIL` existe, el correo; el CTA de contacto conserva el chat alojado como fallback                                                                                                                                                                                                                        |
| Formulario de Tawk desactivado       | El visitante puede escribir sus datos en el chat; no hay captura estructurada ni ticket sin un email válido                                                                                                                                                                                                                                                  |
| Ruta desconocida                     | `dist/404.html` sirve una página `noindex` en español con enlace a `/`                                                                                                                                                                                                                                                                                       |
| Viewport menor de `1024 × 720`       | El home vuelve al flujo vertical normal; el modo apilado no se activa                                                                                                                                                                                                                                                                                        |
| `prefers-reduced-motion: reduce`     | La rueda, las teclas y los saltos usan scroll nativo; se cancelan las entradas animadas (cascadas y reveals). Los orbes y el pulso ambiental siguen activos por decisión de producto                                                                                                                                                                         |
| Sin la API de Popover                | El botón de hamburguesa se oculta y los enlaces de navegación quedan en flujo bajo el header                                                                                                                                                                                                                                                                 |
| Puntero táctil o grueso              | La rueda no se intercepta; se conserva la inercia del sistema                                                                                                                                                                                                                                                                                                |
| `localStorage` no disponible         | El tema funciona por sesión; el error se ignora                                                                                                                                                                                                                                                                                                              |
| `PUBLIC_CONTACT_EMAIL` vacío         | Los CTAs apuntan a `#contacto`; el chat sigue disponible y el aviso de error no muestra correo                                                                                                                                                                                                                                                               |
| `PUBLIC_SITE_URL` vacía              | El build de producción falla con un mensaje explícito; en desarrollo se usa `http://localhost:4321`                                                                                                                                                                                                                                                          |
| Navegador sin `IntersectionObserver` | Las animaciones de entrada no se ejecutan; el contenido permanece visible (`BuildProcess` lo comprueba explícitamente, el resto falla en silencio)                                                                                                                                                                                                           |

## 12. Verificación

Cualquier cambio:

1. `npm run verify` debe pasar: `lint`, `format:check`, `check:astro` y el build.
2. Revisar `/` en el servidor de desarrollo, no solo el fuente.
3. Comprobar que el HTML construido no incorpora scripts de hidratación de Vue
   (`client:*`). Los scripts permitidos son los siete de la tabla de §6.
4. Revisar que el texto visible no esté codificado en `.astro` o `.vue`: debe
   venir de `src/i18n/ui.ts` o del `i18n.ts` del slice.
5. Si se tocó configuración, verificar los tres sitios de §9 y reconstruir.
6. Comprobar que `dist/robots.txt`, `dist/sitemap.xml`, `dist/404.html` y
   `dist/og/es.jpg` existen, y que el JSON-LD del HTML parsea como JSON válido.
7. Si cambia el hero o la marca, regenerar `public/og/es.jpg` capturando
   `/` a 1200×630 con Chrome headless y convirtiendo a JPEG.

No existe CI ni suite de tests. El linter (ESLint flat), Prettier y `astro check`
cubren estilo, imports sin usar y tipos en el build local.

## 13. Límites conocidos y deuda

- La documentación se mantiene a mano; no hay generación automática ni comprobación
  de enlaces. Revisar `docs/` al cambiar una frontera o un nombre de archivo.
- No hay tests ni CI. `astro check` aporta los tipos, pero no reemplaza una suite.
- Los logos de empresa son opcionales y decorativos: si no hay archivo, el nombre
  en texto ya identifica la empresa. No se inventan capturas ni monogramas.
- El chat es Tawk.to: el panel, su idioma, sus formularios y su apariencia se
  configuran en el panel de Tawk, no en este repositorio. El sitio solo controla
  la burbuja, la nota de expectativas y el momento de carga. La captura asíncrona
  (Pre-Chat/Offline form, WhatsApp opcional, Chat Rescue Trigger, Mail
  Notifications y tickets) se configura en Tawk; el ticket requiere un email
  válido. La apariencia del panel debe mantenerse alineada con los tokens de
  `DESIGN.md` desde allí. Checklist operativa: `docs/tawk.md`.
- El runtime cliente de Vue se emite aunque no haya islas;
  `scripts/prune-unused-client.mjs` lo elimina después del build solo si ningún
  HTML lo referencia, así que una isla futura conserva el archivo.
- El CLI de AccessLint no es compatible con Chrome 150 en este entorno; la capa
  medida se cubre con Lighthouse/axe.
- `docs/visual-reference.md` conserva una propuesta de paleta anterior; la paleta
  vigente es la de `src/infra/styles/theme.css`.
- El sitio no tiene CMS: el copy se edita en los `i18n.ts` y se reconstruye.
- La landing es una sola página indexable; las páginas de proyecto/caso son la
  siguiente palanca de SEO y todavía no existen.

## 14. Decisiones

| ADR                                                            | Decisión                                            |
| -------------------------------------------------------------- | --------------------------------------------------- |
| [0001](./decisions/0001-astro-estatico-vue-sin-hidratacion.md) | Astro estático con Vue solo en build                |
| [0002](./decisions/0002-contextos-y-slices.md)                 | Contextos delimitados y slices verticales           |
| [0003](./decisions/0003-rutas-con-prefijo-de-locale.md)        | Rutas con prefijo de locale y copy tipado           |
| [0004](./decisions/0004-progressive-enhancement.md)            | Mejora progresiva y cero hidratación                |
| [0005](./decisions/0005-tokens-css-first.md)                   | Tailwind 4 CSS-first con tokens centralizados       |
| [0006](./decisions/0006-landing-en-la-raiz-y-apex-canonico.md) | Landing en la raíz y apex canónico                  |
| [0008](./decisions/0008-chat-tawk-burbuja-propia.md)           | Chat de Tawk.to con burbuja propia y carga diferida |
| [0009](./decisions/0009-sitio-en-un-solo-idioma.md)            | Sitio en un solo idioma: sin rutas por locale       |

Cuando una decisión cambie, se escribe un ADR nuevo que referencia y reemplaza al
anterior. Los ADR no se borran.
