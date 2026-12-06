# ADR-0010: Mejora progresiva y accesibilidad del home

## Estado

Aceptado

## Fecha

2026-12-06

## Contexto

La revisión del home detectó contenido de Herramientas que dependía de radios y
CSS, una navegación compactada que desaparecía con JavaScript, una rotación de
citas que no anunciaba sus cambios, motion persistente sin pausa global y una
composición apilada que debía permitir más altura cuando el contenido crece.
El producto requiere HTML en español, build estático, cero hidratación y
degradación sin JavaScript. La identidad visual ya aprobada conserva el movimiento
ambiental.

## Decisión

- Mantener radios nativos para seleccionar grupos de Herramientas. Con JavaScript
  se muestra un panel; se anuncia el cambio y `hidden="until-found"` permite
  buscar paneles inactivos cuando el navegador lo soporta. Sin JavaScript se
  muestran todos los paneles en orden lineal.
- Mantener `<details>/<summary>` para la participación y las soluciones de
  Proyectos, según elección explícita de producto.
- La navegación del encabezado conserva un único `<nav>` de enlaces. En móvil un
  botón de hamburguesa abre ese mismo `<nav>` como panel nativo (`popover`); en
  escritorio es una fila en línea. No se usa `menubar` ni lógica de teclado de
  aplicación, y sin Popover los enlaces quedan en flujo.
- El movimiento ambiental conserva su diseño y corre siempre, también con
  `prefers-reduced-motion`; no hay control de pausa en el header. Con
  `prefers-reduced-motion` no se ofrecen animaciones de entrada y el carrusel
  no rota.
- Las animaciones de entrada se activan solo después de detectar el observador y
  bajo `prefers-reduced-motion: no-preference`, con contenido visible por defecto.
- Los controles obtienen superficies de borde y objetivos mayores. Las hairlines
  decorativas permanecen sutiles; colores forzados usan colores del sistema.
- En resoluciones de pantalla con escala alta, el apilado de 100dvh se relaja a
  flujo natural para evitar recortar texto.

## Alternativas consideradas

### Convertir Herramientas en tabs ARIA

- Pros: asociación explícita entre pestañas y panel.
- Contras: requeriría teclado de flechas/foco móvil y lógica adicional; radios
  nativos ya proporcionan selección exclusiva y teclado.
- Rechazada para este pase: las guías permiten conservar radios y se evita
  implementar de forma incompleta el patrón tabs.

### Retirar las animaciones ambientales

- Pros: elimina el movimiento persistente por completo.
- Contras: contradice una decisión visual del producto.
- Rechazada: el motion se mantiene siempre activo por decisión visual del
  producto; `prefers-reduced-motion` solo cancela las entradas animadas.

### Mantener la navegación móvil sin menú

- Pros: el header no necesita botón ni estado de panel.
- Contras: con cuatro secciones, una fila de enlaces apretados o desplazable
  empeora el descubrimiento y el objetivo táctil.
- Rechazada: el menú nativo mantiene los enlaces como enlaces, ocupa una fila
  y no añade una jerarquía de comandos.

## Consecuencias

- No se añade dependencia ni hidratación. Los scripts añadidos son locales,
  pequeños y con fallback estático.
- Los paneles de Herramientas siguen todos en el HTML; los navegadores compatibles
  con `hidden="until-found"` pueden exponer los paneles inactivos en la búsqueda.
- La navegación móvil es un panel nativo bajo el header con enlaces apilados de
  44 px, CTA de contacto y cierre por toque fuera, `Esc`, enlace o cambio a
  escritorio. Sin Popover, los enlaces quedan en flujo y no se pierde navegación.
- El movimiento ambiental corre siempre, también con `prefers-reduced-motion`;
  esa preferencia solo cancela las entradas animadas.
- La adaptación del apilado usa una heurística de resolución para favorecer flujo
  natural en pantallas densas; debe comprobarse en dispositivos reales y zoom antes
  de tratarse como detector universal de texto ampliado.
