# Tawk.to: captura asíncrona y tickets

Objetivo: si el visitante se va antes de que respondas, debe quedar un nombre,
un email y —si quiere— un WhatsApp, y debes poder responderle después por email.

Todo esto se configura **en el dashboard de Tawk**, no en el repositorio. El sitio
solo pone la burbuja, la nota de expectativas y la carga diferida.

## 1. Formulario previo al chat (visitante en línea)

1. **Administration → Chat Widget → Widget Content → Edit Content**.
2. En **Widget State**, elige **Pre-Chat** y activa **Enable Pre-Chat**.
3. En **Body Cards**, añade **Form**.
4. Deja los campos por defecto y añade:
   - **Name** — obligatorio (estrella).
   - **Email** — obligatorio (estrella).
   - **WhatsApp (opcional, con código de país)** — tipo **Text**, enlazado a un **Custom Attribute**
     llamado `WhatsApp` con formato **Short Text**. Se crea desde el desplegable
     **Custom Attribute → + New Custom Attribute**.
   - **Cuéntame qué necesitas** — tipo **Text Area**, opcional, para que el
     ticket nazca con contexto.
5. Guarda. El formulario aparece antes del primer mensaje.

Nombre y email son la llave del ticket; WhatsApp es opcional y no verificado.
Si dejas el email opcional, el visitante puede saltarse el formulario y perderás
la vía de respuesta.

## 2. Formulario offline (no estás disponible)

1. **Administration → Chat Widget → Widget Content → Edit Content**.
2. En **Widget State**, elige **Offline**.
3. Edita la tarjeta **Form** con el lápiz.
4. **Name**, **Email** y **Message** vienen por defecto; **Name** y **Email** son
   obligatorios y no se pueden quitar.
5. Añade **WhatsApp (opcional, con código de país)** como **Text**, enlazado al mismo Custom Attribute
   `WhatsApp`, y guarda.

El envío cae en **Inbox**. Desde ahí se convierte en ticket y se responde.

## 3. Chat Rescue Trigger (estás en línea, pero ocupado)

1. **Administration → Triggers → Add Trigger**.
2. Tipo **Basic — Chat Rescuer Trigger**.
3. Delay: 20–30 segundos. Si un agente entra antes, no se envía.
4. Mensaje sugerido:

   > Si no puedo responder ahora, deja tu nombre, email y WhatsApp y te escribo
   > luego.

5. Suggested Messages: «Dejar mis datos», «Espero».
6. Guarda.

El formulario previo ya captura los datos; este trigger cubre al visitante que
empezó a escribir y se impacienta. Si sabes que no vas a responder, pon tu estado
en **Away** u **Offline** para que aparezca el formulario offline.

## 4. Notificaciones por email

1. **Administration → Mail Notifications**.
2. Activa y elige destinatarios para:
   - **Offline Form** — el formulario offline.
   - **Missed Chats** — chats que quedaron sin respuesta.
   - **New Tickets** — tickets nuevos (solo miembros del equipo).
   - **Chat Transcripts** — opcional; transcripción completa.
3. Guarda y prueba cada tipo.

Sin esto, el mensaje queda en el Inbox pero no te enteras hasta que entras.

## 5. Crear el ticket y responder

- **Offline:** Inbox → abre el mensaje offline → **Create Ticket** → escribe el
  mensaje → **Create**. El email del formulario se usa por defecto.
- **Chat perdido:** Inbox → Chats → abre la conversación → **Create Ticket**.
  Necesitas nombre y email; el formulario previo los deja listos.
- **Responder:** Inbox → **Tickets** → abre el ticket → responde ahí, o responde
  al email del ticket. El visitante recibe el ticket por email y puede contestar
  por email; el hilo se sincroniza.

No respondas al email personal del visitante: rompe el hilo del ticket. Usa el
email de reenvío del ticket.

## 6. WhatsApp

El campo del formulario guarda el número en el contacto y en el sidebar del Inbox.
Tawk **no envía mensajes de WhatsApp** desde ese campo: tendrías que copiar el
número y escribirle tú.

Si quieres que WhatsApp sea un canal dentro de Tawk, conecta un número de
WhatsApp Business (WABA), por ejemplo con **WhatsApp Coexistence**. Eso es una
integración aparte, con sus requisitos y posibles costes; el campo opcional del
formulario no la sustituye.

## Límites y orden de lectura

- El formulario previo puede reducir el número de chats. A cambio, asegura el
  email y permite el ticket. Es el intercambio que pide este flujo.
- El ticket exige un email válido. Sin email, Tawk no puede responder ni crear el
  ticket; WhatsApp no lo sustituye.
- El idioma de los formularios es el del widget. Para `/` está en español; `/en/`
  necesitaría un segundo widget para tener etiquetas en inglés. El sitio usa un
  solo widget.
- El campo **Phone** nativo no se puede enlazar a un Custom Attribute. Por eso el
  WhatsApp va como **Text** enlazado a `WhatsApp`.
- Tawk recoge nombre, email y WhatsApp y usa cookies. Si publicas aviso de
  privacidad, inclúyelo; el pie ya no afirma «sin cookies ni rastreadores».
