# ADR-0007: Capítulo de experiencia en altura natural

## Estado

Aceptado

## Fecha

2026-12-01

## Contexto

«Experiencia y soluciones» es la sección más densa del home: tres empresas y once
proyectos con descripción, participación y soluciones. Dentro de una pantalla fija
de `100dvh` el cuerpo de la ficha medía 386 px para 2 139 px de contenido; el resto
vivía en un scroll interno con `overscroll-behavior: contain` que detenía el scroll
de página, y el pie de la ficha quedaba bajo el botón flotante de sección. El
eyebrow se colaba bajo la cabecera fija en portátiles de 720 px. No existía un
lugar para capturas de producto.

## Decisión

- Solo la sección de proyectos deja de ser una pantalla `100dvh`: se marca con
  `slide--tall` y `slides.css` la vuelve `position: relative`, altura automática y
  `overflow: visible`.
- Cada empresa abre un capítulo y cada proyecto una ficha de texto. La descripción
  permanece visible; participación y soluciones se expanden con `<details>` nativo.
- El botón flotante de sección se oculta mientras el capítulo es la pantalla
  actual; la cabecera fija conserva la navegación.
- El script de página deja de suponer alturas iguales: mide cada hoja, deriva los
  tops acumulados y los recalcula con `ResizeObserver`, `resize`, `load` y fuentes.
  El drift y el fundido del capítulo quedan en cero.
- Los logos son opcionales y decorativos si el nombre aparece en texto. No se
  inventan capturas de producto ni métricas.

## Alternativas consideradas

### Catálogo de una pantalla con fichas de un proyecto

- Pros: conserva las nueve pantallas de `100dvh`; no toca `Page.astro`.
- Contras: diez de los once casos quedan detrás de un clic y el texto de lectura
  vuelve a comprimirse para caber.
- Rechazada: el problema es la lectura, no solo el scroll.

### Página dedicada por caso

- Pros: lectura cómoda y URL propia por proyecto.
- Contras: 22 rutas bilingües, sitemap, navegación y copy duplicado para once casos
  sin URL pública.
- Rechazada: amplía el producto, no corrige la sección.

### Mantener la pantalla fija y ocultar el scroll interno

- Pros: cambio mínimo.
- Contras: el contenido seguiría sin caber; recortarlo o paginarlo esconde trabajo
  real.
- Rechazada: no resuelve el encargo.

## Consecuencias

- El sistema de pantallas tiene una excepción documentada: ocho hojas fijas y un
  capítulo de lectura.
- El contador, los saltos por ancla y el drift dependen de la medición; las
  imágenes perezosas obligan a observar el layout.
- Sin JavaScript se mantienen los detalles nativos; solo se pierde el botón
  flotante de sección.
- `PRODUCT.md`, `DESIGN.md` y `docs/system-design.md` describen el capítulo, no la
  ficha con scroll.
