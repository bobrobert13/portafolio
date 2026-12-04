# ADR-0008: Chat de Tawk.to con burbuja propia

## Estado

Aceptado

## Fecha

2026-12-04

## Contexto

El sitio resolvía el contacto con un formulario propio que enviaba a
`/api/contact` y terminaba en un `mailto:` cuando el endpoint no estaba
configurado. El propietario instala Tawk.to y quiere que el contacto viva en una
burbuja flotante, no en un formulario duplicado.

El sitio es estático, con una CSP estricta (`default-src 'self'`, `frame-src
'none'`, `connect-src 'self'`), cero hidratación y una regla de diseño plana: sin
sombras difusas ni tarjetas flotantes. Cualquier widget de terceros introduce
peticiones, cookies y una superficie visual fuera del sistema.

## Decisión

- Se elimina el formulario de contacto y su script de validación.
- La captura asíncrona vive en Tawk: formulario previo y formulario offline con
  nombre, email y un campo de texto «WhatsApp (opcional)» enlazado a un atributo
  de contacto; Chat Rescue Trigger para chats sin respuesta; Mail Notifications;
  y tickets respondidos por email desde el Inbox. El sitio no implementa un
  formulario paralelo ni un backend.
- La columna de contacto muestra una nota de expectativas: si no hay respuesta
  inmediata, el visitante deja nombre, email y WhatsApp opcional y se le responde
  después.
- El contacto primario es un chat de Tawk.to cargado solo cuando el visitante
  pulsa la burbuja o el CTA «Abrir chat». En la primera carga no hay peticiones a
  Tawk.
- La burbuja es propia: píldora de papel con un disco de acento y el glifo de
  conversación, alineada con la navegación flotante existente. El lanzador nativo
  de Tawk se oculta con `#min-widget`, `#chat-bubble` y `#message-preview`; el panel del chat conserva su marca.
- Al abrir el panel, la burbuja se retira y el foco pasa al iframe. Al minimizar,
  la burbuja vuelve y recupera el foco.
- Sin JavaScript, el CTA de contacto abre el chat alojado de Tawk en otra pestaña.
  El correo sigue disponible cuando `PUBLIC_CONTACT_EMAIL` está configurado.
- La CSP permite los dominios de Tawk en `script-src`, `style-src`, `font-src`,
  `img-src`, `connect-src`, `frame-src` y `form-action`; el resto sigue cerrado.
- El pie deja de afirmar «sin cookies ni rastreadores»: ahora dice «Hecho con
  Astro».
- La apariencia del panel (idioma, formulario previo, colores, tipografía) se
  configura en Tawk; no se versiona. Debe seguir los tokens de `DESIGN.md`.
- La checklist operativa (formulario previo, offline, WhatsApp, trigger, mail
  notifications y tickets) vive en `docs/tawk.md`.

## Alternativas consideradas

### Usar el lanzador nativo de Tawk

- Pros: una sola pieza, sin CSS de integración; Tawk gestiona el lanzador.
- Contras: su forma, tipografía y color no son tokens del sitio; el control vive
  en el panel de Tawk y no en el repositorio.
- Rechazada: la burbuja es una superficie permanente del sitio.

### Mantener el formulario y añadir el chat

- Pros: dos canales; el correo no depende de Tawk.
- Contras: duplica la intención de contacto y conserva un endpoint que no existe.
- Rechazada: el propietario pidió ocultar el formulario.

### Incrustar Tawk en modo `embedded`

- Pros: el panel se integra en el flujo, sin lanzador flotante.
- Contras: deja de ser una burbuja global y obliga a reservar una superficie en la
  página.
- Rechazada: el requisito es una burbuja persistente.

## Consecuencias

- `ChatBubble.astro` contiene el markup, los estados y el cargador diferido; no
  hay componente Vue ni hidratación.
- Los selectores `#min-widget`, `#chat-bubble` y `#message-preview` son una
  dependencia del DOM de Tawk. Si Tawk cambia esos ids, su lanzador nativo
  reaparecería; la prueba de humo debe comprobarlo.
- La CSP de `public/_headers` y `vercel.json` debe mantenerse sincronizada con los
  dominios de Tawk.
- Tawk puede establecer cookies y recibe la IP del visitante al abrir el chat; no
  se carga antes de una acción deliberada.
- El panel no se puede tematizar desde el repositorio. Los cambios de apariencia
  se hacen en Tawk y se verifican contra `DESIGN.md`.
- El fallback sin JavaScript es el chat alojado; el `mailto:` sigue en el pie y en
  el panel de contacto.
