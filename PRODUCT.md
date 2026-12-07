# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Personas y negocios que necesitan un sitio o una aplicación web en español y mantenible, y buscan a alguien que resuelva diseño y código en un solo proceso.
- Reclutadores técnicos y equipos de producto que revisan el portafolio para evaluar experiencia, stack y criterio.
- Todos llegan al mismo sitio, en español. La sección «Experiencia y soluciones» debe servir a quien evalúa y a quien contrata sin optimizar para uno solo.

## Product Purpose

Portafolio personal en español que reúne el trabajo, las decisiones técnicas y los servicios ofrecidos. Existe para que un visitante entienda en pocos segundos qué se construye y cómo se trabaja, y para que dé el siguiente paso: abrir el chat, escribir por correo o abrir un caso concreto. El éxito de la sección de proyectos es que el visitante pueda situar el estudio, sus clientes y las empresas reales, entender su participación en cada proyecto y reconocer las soluciones aplicadas.

## Positioning

Producto completo, de la interfaz al despliegue: sitios estáticos, aplicaciones web, PWA y apps Android con Capacitor, con el mismo estándar de arquitectura, backend, interfaz, rendimiento, accesibilidad, SEO, pruebas y coste. El sitio se genera en el build con Astro y Vue, sin hidratación: el despliegue es un directorio de archivos, el rendimiento es una restricción de diseño y la documentación es parte del entregable. El stack se puede copiar; lo que no se copia es el criterio para elegir los límites, la degradación sin JavaScript y el hábito de dejar el proyecto editable sin el autor.

## Operating Context

- Un solo mantenedor. El copy vive en `src/pages/_contexts/home/index/i18n.ts` y se edita a mano; no hay CMS, base de datos ni backend.
- El contenido es real y se completa proyecto a proyecto: un cliente puede aparecer solo con su nombre hasta que se documenten descripción, responsabilidades y soluciones. No existen métricas de negocio, de rendimiento ni de conversión.
- OrinocoDev es el estudio; Cuantia, OrinocoIO, ForoChats, Mundo Oriental, EnviosMB, OrinocoCRM y la API de pagos centralizada son sus clientes. GLG (Global Logistic Group) y Colegio Simón Bolívar son empresas aparte. Todas son reales y verificables.
- La entrega se valida con `npm run build` y revisión manual de `/`; no hay tests, linter ni `astro check`.

## Capabilities and Constraints

- Astro estático en un solo idioma; siete secciones del home en pantallas apiladas de `100dvh` desde 1024 × 720 px y el capítulo «Experiencia y soluciones» a altura natural. Con escala de pantalla alta, las hojas vuelven a flujo natural.
- La oferta cubre el producto completo: interfaz, API, datos, pruebas y despliegue.
- Cero hidratación: Vue solo en build. Los comportamientos son scripts explícitos y pequeños (tema, menú móvil, scroll, carrusel de citas, selección de herramientas, cascadas, chat y entrada del kit); Proyectos conserva detalles nativos.
- Sin router, estado global, content collections, tests ni comprobación de tipos independiente.
- Tokens en `src/infra/styles/theme.css`; utilidades en `utilities.css`; sin `tailwind.config.js`.
- La sección de proyectos es el único tramo de altura natural: se lee de corrido, sin scroll interno. Cada proyecto es una ficha de texto, sin imagen ni portada.
- Todo el texto está en español; no hay rutas por idioma.
- El contacto primario es el chat de Tawk. La captura asíncrona (nombre, email y WhatsApp opcional en el formulario previo/offline, ticket y respuesta por email) se configura en Tawk; el sitio solo muestra la burbuja y la nota de expectativas.

## Brand Commitments

- Nombre «Trebor»; voz editorial técnica, primera persona, frases cortas y sin adjetivos de relleno.
- Español, único idioma.
- Paleta cocoa, crema, naranja y oliva; Archivo y JetBrains Mono autoalojadas.
- Marco editorial sin sombras difusas: la profundidad viene de bordes y fondos. Las flechas son el único icono.

## Evidence on Hand

- Copy en español de OrinocoDev con sus siete clientes documentados (descripción, participación y soluciones), GLG (Global Logistic Group) y Colegio Simón Bolívar.
- Los repositorios de OrinocoDev, GLG y el Colegio son privados. Sitios públicos enlazados desde el portafolio: Cuantia (mobile.cuantia.io), EnviosMB (enviosmb.com) y GLG (glgfreight.com).
- Cuentas públicas de Instagram: OrinocoDev, ForoChats, Cuantia (dos), EnviosMB, OrinocoIO, GLG y Colegio Simón Bolívar; el resto de proyectos no tiene.
- El hero no publica retrato: su composición es tipográfica, con el titular a la izquierda, el lead y los CTAs a la derecha y las cifras al pie.
- No se publican imágenes de producto: se descartó la galería y cada proyecto se muestra solo con su texto. Las capturas disponibles no se usan en el sitio.
- Ausencias que ninguna propuesta debe inventar: métricas de resultados, testimonios, logotipos de clientes, cifras de rendimiento.

## Product Principles

1. El contenido existe sin JavaScript; el comportamiento es una mejora.
2. Los límites del sistema son la unidad de diseño: capas, tokens y contratos antes del componente.
3. Un solo idioma desde el inicio, sin capas de traducción.
4. Documentar es parte de entregar; el proyecto debe seguir en pie sin el autor.
5. La velocidad se decide antes de la primera línea y se nota en el coste de cada cambio.

## Accessibility & Inclusion

HTML semántico, navegación por teclado y contraste comprobado. Proyectos usa `<details>/<summary>` por decisión de producto; el texto está en el HTML, aunque las fichas se abren bajo demanda. Herramientas conserva radios nativos; sin JavaScript, los paneles se leen en secuencia. Las animaciones ambientales corren siempre, también con `prefers-reduced-motion`; esa preferencia solo cancela las entradas animadas. En móvil la navegación vive en un menú de hamburguesa nativo.
