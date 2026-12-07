/**
 * Shared chrome strings (header, footer, accessibility). Page content lives in
 * the page slice's own `i18n.ts`, next to the markup that uses it.
 */
const ui = {
	'nav.home': 'Inicio',
	'nav.about': 'Sobre mí',
	'nav.process': 'Proceso',
	'nav.projects': 'Proyectos',
	'nav.tools': 'Herramientas',
	'menu.open': 'Abrir menú',
	'menu.close': 'Cerrar menú',
	'cta.contact': 'Hablemos',
	'chat.open': 'Hablemos',
	'a11y.chatOpen': 'Hablemos: abrir el chat',
	'chat.error': 'No se pudo abrir el chat. Inténtalo de nuevo.',
	'a11y.mainNav': 'Navegación principal',
	'a11y.footerNav': 'Navegación del pie',
	'theme.toggle': 'Cambiar tema',
	'a11y.skipToContent': 'Saltar al contenido',
	'a11y.backToTop': 'Volver arriba',
	'a11y.nextSection': 'Siguiente sección',
	'footer.explore': 'Explorar',
	'footer.contact': 'Contacto',
	'footer.whatsapp': 'WhatsApp',
	'footer.linkedin': 'LinkedIn',
	'footer.tagline': 'Llevo productos de la idea a producción.',
	'footer.rights': 'Todos los derechos reservados.',
} as const;

export type UIKey = keyof typeof ui;

export function t(key: UIKey): string {
	return ui[key];
}
