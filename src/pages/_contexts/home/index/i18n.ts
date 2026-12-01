import type { Locale } from '@/config';

/** Project entries render only the fields they carry, so real data can land
 *  client by client without placeholder copy. */
interface ProjectSolution {
	title: string;
	detail: string;
}

interface ProjectCopy {
	slug: string;
	name: string;
	coverAlt?: string;
	detail?: string;
	participation?: string[];
	solutions?: ProjectSolution[];
	repo?: {
		visibility: 'private' | 'public';
		url?: string;
	};
	team?: boolean;
	logo?: string;
}

interface CompanyCopy {
	slug: string;
	name: string;
	meta: string;
	period?: string;
	mark: string;
	logo?: string;
	context?: string;
	projects: ProjectCopy[];
}

interface ProjectsCopy {
	eyebrow: string;
	title: string;
	description: string;
	experienceLabel: string;
	projectsLabel: string;
	participationLabel: string;
	solutionsLabel: string;
	repoPrivateLabel: string;
	repoPublicLabel: string;
	teamLabel: string;
	cta: string;
	items: CompanyCopy[];
}

/**
 * Home copy. Every user-visible string lives here, in both locales.
 * Laid out to mirror the reference composition in `docs/visual-reference.md`.
 */
const es = {
	meta: {
		title: 'Desarrollo de producto web',
		description:
			'Portafolio de Robert Caraballo: cuatro años trabajando con equipos y clientes para llevar productos de la idea a producción, con foco en entrega, claridad y resultados.',
	},
	hero: {
		eyebrow: 'Desarrollo de producto · Entrega',
		title: ['Ideas claras.', 'Producto real.', 'Sin fricción.'],
		lead: 'Cuatro años trabajando con equipos y clientes para llevar productos de la idea a producción. Ordeno el alcance, priorizo lo que importa y cuido que la entrega llegue clara y a tiempo, y que el esfuerzo rinda.',
		primaryCta: 'Hablemos',
		secondaryCta: 'Ver proyectos',
		portraitAlt: 'Retrato provisional del autor',
		stats: [
			{ label: 'Años de experiencia', value: '4' },
			{ label: 'Clientes y empresas', value: '9' },
			{ label: 'Foco', value: 'Entrega' },
		],
	},
	manifesto: {
		title: 'La velocidad empieza en el diseño.',
		lead: 'Arquitectura, tolerancia, trazabilidad, servidores, sostenibilidad y costo. Decisiones que se toman antes de la primera línea y se notan en el coste de cada cambio.',
		cards: [
			{
				title: 'Arquitectura',
				detail: 'Límites, módulos y contratos antes del primer componente.',
			},
			{
				title: 'Tolerancia',
				detail: 'Fallos previstos, reintentos y degradación controlada.',
			},
			{
				title: 'Trazabilidad',
				detail: 'Logs, métricas y decisiones que se pueden reconstruir.',
			},
			{
				title: 'Servidores',
				detail: 'Entornos, despliegue y capacidad con margen.',
			},
			{
				title: 'Sostenibilidad',
				detail: 'Documentación y deuda bajo control para seguir cambiando.',
			},
			{
				title: 'Costos',
				detail: 'Menos fricción y un coste por cambio que se puede defender.',
			},
		],
	},
	services: {
		title: 'Qué construyo y cómo puedo ayudarte.',
		description:
			'Servicios de desarrollo web para proyectos que necesitan una base ligera, bilingüe y fácil de mantener.',
		cta: 'Ver proceso',
		tabsLabel: 'Servicios',
		specimens: {
			build: {
				label: 'Salida del build',
				lines: [
					'$ npm run build',
					'├─ /index.html',
					'├─ /en/index.html',
					'├─ /es/index.html',
					'└─ /404.html',
					'',
					'4 páginas · 0 scripts de hidratación',
				],
				note: 'El artefacto es dist/. No hay proceso en ejecución.',
			},
			scale: {
				label: 'Escala real del sitio',
				rows: [
					{ meta: 'Display · 112 / 1.00 / −0.04', sample: 'Sitios rápidos.' },
					{ meta: 'Headline · 56 / 1.05 / −0.032', sample: 'Experiencia y soluciones.' },
					{ meta: 'Label · 11 / 0.10 em', sample: 'Proyectos · Soluciones' },
				],
				note: 'Muestras reducidas; los valores son los reales.',
			},
			focus: {
				label: 'Pruébalo: pulsa Tab',
				action: 'Hablemos',
				hint: 'El anillo es el foco real del sistema.',
				swatches: [
					{ tone: 'accent', label: 'acento vivo · solo relleno' },
					{ tone: 'accent-text', label: 'acento profundo · texto pequeño' },
				],
			},
			payload: {
				label: 'Lo que envía esta página',
				stats: [
					{ value: '04', label: 'rutas de HTML escritas en el build' },
					{ value: '01', label: 'script de página: scroll y pantallas' },
					{ value: '00', label: 'fuentes o peticiones a terceros' },
				],
				note: 'Sin imágenes en esta sección. El CSS es una sola hoja.',
			},
			seo: {
				label: 'Cabecera real, sin resumir',
				lines: [
					'<link rel="canonical"',
					'      href="{origin}/">',
					'<link rel="alternate" hreflang="en"',
					'      href="{origin}/en/">',
					'<link rel="alternate" hreflang="es"',
					'      href="{origin}/">',
					'<link rel="alternate" hreflang="x-default"',
					'      href="{origin}/">',
				],
			},
			docs: {
				label: 'Lo que queda al entregar',
				files: [
					{ name: 'AGENTS.md', role: 'reglas y límites' },
					{ name: 'DESIGN.md', role: 'tokens y componentes' },
					{ name: 'docs/system-design.md', role: 'cómo está construido' },
					{ name: 'docs/decisions/', role: 'por qué se decidió así' },
				],
			},
		},
		items: [
			{
				number: '01',
				slug: 'static',
				specimen: 'build',
				title: 'Sitios estáticos',
				description:
					'Astro genera el HTML en el build. El despliegue es un directorio de archivos, sin servidor.',
				tags: ['Astro', 'SSG'],
			},
			{
				number: '02',
				slug: 'interface',
				specimen: 'scale',
				title: 'Diseño de interfaz',
				description:
					'Jerarquía, tipografía y tokens antes de escribir componentes.',
				tags: ['Sistema visual', 'Tokens'],
			},
			{
				number: '03',
				slug: 'a11y',
				specimen: 'focus',
				title: 'Accesibilidad',
				description:
					'HTML semántico, navegación por teclado y contraste comprobado.',
				tags: ['WCAG', 'Teclado'],
			},
			{
				number: '04',
				slug: 'performance',
				specimen: 'payload',
				title: 'Rendimiento',
				description:
					'Presupuesto de carga, imágenes dimensionadas y cero JavaScript por defecto.',
				tags: ['Core Web Vitals', 'Imágenes'],
			},
			{
				number: '05',
				slug: 'seo',
				specimen: 'seo',
				title: 'SEO técnico',
				description:
					'Canonical, hreflang y metadatos por idioma en cada ruta.',
				tags: ['i18n', 'Metadatos'],
			},
			{
				number: '06',
				slug: 'maintenance',
				specimen: 'docs',
				title: 'Mantenimiento',
				description:
					'Dependencias mínimas y documentación para que el sitio siga en pie.',
				tags: ['Docs', 'Refactor'],
			},
		],
	},

	quotes: {
		title: 'Arte y oficio, no sobreingeniería.',
		items: [
			{
				reflection: 'Quitar también es una forma de cuidar lo que queda.',
				quote:
					'La perfección se alcanza no cuando no hay nada que añadir, sino cuando no hay nada que quitar.',
				author: 'Antoine de Saint-Exupéry',
				work: 'Terre des hommes, 1939',
			},
			{
				reflection: 'Lo obvio se copia; lo significativo se decide.',
				quote: 'La simplicidad consiste en sustraer lo obvio y añadir lo significativo.',
				author: 'John Maeda',
				work: 'The Laws of Simplicity, 2006',
			},
			{
				reflection: 'La forma no compite con el uso: lo hace visible.',
				quote: 'La forma siempre sigue a la función.',
				author: 'Louis Sullivan',
				work: 'The Tall Office Building Artistically Considered, 1896',
			},
			{
				reflection: 'Lo que no sirve ni conmueve solo ocupa sitio.',
				quote:
					'No tengas en casa nada que no sepas que es útil o que no creas que es bello.',
				author: 'William Morris',
				work: 'The Beauty of Life, 1880',
			},
			{
				reflection: 'El arte no decora lo que ya se ve: revela lo que estaba ahí.',
				quote: 'El arte no reproduce lo visible; hace visible.',
				author: 'Paul Klee',
				work: 'Schöpferische Konfession, 1920',
			},
		],
	},

	process: {
		title: '¿Cómo trabajo?',
		description:
			'Cuatro momentos para llevar una idea a producción sin perder el rumbo: entender el negocio, acordar el alcance, construir por partes y medir lo que se entrega.',
		cta: 'Cuéntame tu proyecto',
		youLabel: 'Tú',
		meLabel: 'Yo',
		closing: {
			lead: 'Primero el problema.',
			tail: 'Después el producto.',
		},
		rows: [
			{
				title: 'Entiendo el negocio',
				give: 'Te llevas: el problema claro',
				you: 'Me cuentas el objetivo, quién lo usa y qué no puede fallar.',
				me: 'Pregunto, ordeno y te devuelvo el problema en una frase que todos compartan.',
			},
			{
				title: 'Acordamos el alcance',
				give: 'Te llevas: prioridades y plan',
				you: 'Decides qué es urgente, qué espera y cuánto se puede invertir.',
				me: 'Te propongo una primera entrega, los riesgos y una fecha realista.',
			},
			{
				title: 'Construimos por partes',
				give: 'Te llevas: producto funcionando',
				you: 'Revisas cada avance y das feedback a tiempo.',
				me: 'Construyo con el equipo, muestro antes de cerrar y ajusto lo que haga falta.',
			},
			{
				title: 'Medimos y sostenemos',
				give: 'Te llevas: producto en producción',
				you: 'Ves qué mejoró y decides el siguiente paso.',
				me: 'Despliego, mido, documento y dejo al equipo listo para seguir.',
			},
		],
	},

	contact: {
		eyebrow: 'Trabajemos juntos',
		title: 'Tu próximo sitio empieza con una conversación.',
		description:
			'De una primera versión a una base que pueda crecer. Trabajo con negocios y personas que necesitan claridad sobre el problema antes de elegir la tecnología.',
		badge: 'Disponibilidad',
		subheading: 'Haz sitio al siguiente paso.',
		detail:
			'Cuéntame qué estás construyendo y dónde necesitas una mano. Respondo por correo.',
		meta: [
			{ label: 'Enfoque', value: 'Sitios estáticos y bilingües' },
			{ label: 'Método', value: 'Diseño y código en el mismo proceso' },
		],
		form: {
			eyebrow: 'Escríbeme',
			lead: 'Una idea. Una primera versión. Un sitio propio.',
			nameLabel: 'Nombre',
			namePlaceholder: 'Tu nombre',
			emailLabel: 'Correo',
			emailPlaceholder: 'tu@correo.com',
			messageLabel: 'Mensaje',
			messagePlaceholder: 'Qué necesitas y para cuándo',
			submit: 'Enviar mensaje',
			errors: {
				name: 'Escribe tu nombre.',
				email: 'Escribe un correo válido.',
				message: 'Escribe un mensaje.',
			},
			status:
				'Se abrió tu cliente de correo con el mensaje. Si no, usa el enlace de abajo.',
			unconfigured: 'El envío no está configurado todavía.',
			fallbackPrefix: 'O escríbeme a',
		},
	},
	about: {
		greeting: 'Hola, soy',
		paragraphs: [
			'Llevo cuatro años trabajando con equipos y clientes para llevar productos de la idea a producción: pagos, gestión escolar, logística y comercio. Ordeno el alcance y las prioridades, y cuido que todos entiendan qué se construye y por qué.',
			'Planifico antes de construir, comunico sin tecnicismos y dejo el trabajo listo para seguir sin depender de mí. Me importa que el producto rinda y que la inversión valga la pena. Si buscas a alguien que ordene, acompañe y sostenga la entrega, escríbeme.',
		],
		cta: 'Escríbeme',
	},
	profile: {
		contactEyebrow: 'Contacto',
		contactLead: '¿Tienes un proyecto en mente? Hablemos por las redes.',
		emailLabel: 'Escríbeme',
		linkedin: 'LinkedIn',
		github: 'GitHub',
	},
	projects: {
		eyebrow: 'Proyectos · Soluciones',
		title: 'Experiencia y soluciones.',
		description:
			'Tres empresas: OrinocoDev y sus clientes, GLG y Colegio Simón Bolívar.',
		experienceLabel: 'Empresas',
		projectsLabel: 'Proyectos',
		participationLabel: 'Mi participación',
		solutionsLabel: 'Soluciones',
		repoPrivateLabel: 'Repo privado',
		repoPublicLabel: 'Repo público',
		teamLabel: 'En equipo',
		cta: 'Hablemos',
		items: [
			{
				slug: 'orinocodev',
				name: 'OrinocoDev',
				meta: 'Estudio de desarrollo · Clientes',
				period: '2022 — 2026',
				mark: 'OD',
				logo: '/img/logos/orinocodev.png',
				context: 'Estudio de desarrollo: los clientes a los que di servicio.',
				projects: [
					{
						slug: 'cuantia',
						name: 'Cuantia',
						logo: '/img/logos/cuantia.png',
						detail:
							'E-commerce regional de productos para el hogar, con una aplicación presencial para gestionar órdenes y comprobaciones de pago automatizadas.',
						participation: [
							'Optimicé la carga del catálogo y rediseñé su UI/UX dentro de la app.',
							'Integré la comprobación automática de pagos contra la API de pagos centralizada y el banco nacional.',
							'Implementé un sistema de meseros para las órdenes presenciales.',
							'Integré cobros con PayPal.',
							'Mantuve el catálogo y gestioné la incorporación continua de nuevos productos.',
							'Gestioné el repositorio y los despliegues en EC2 (AWS).',
						],
						solutions: [
							{
								title: 'Comprobación automática de pagos',
								detail: 'Integrada con la API de pagos centralizada y el banco nacional.',
							},
							{
								title: 'Sistema de meseros',
								detail: 'Órdenes presenciales conectadas al flujo de la app.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'orinocoio',
						name: 'OrinocoIO',
						logo: '/img/logos/orinocoio.png',
						detail:
							'Pasarela para enviar y recibir criptomonedas y divisas. La segunda versión —frontend y backend nuevos— quedó completa pero no llegó a producción: unificaba cuentas, operaciones, anuncios, auditoría y soporte en una sola plataforma.',
						participation: [
							'Desplegué funcionalidades en producción y monté su monitorización.',
							'Desarrollé la segunda versión del frontend y del backend: cuentas, operaciones, anuncios, auditoría y soporte.',
							'Implementé el flujo de operaciones con saldos, comisiones y liquidez de anuncios, cuidando que el dinero no se descuadre.',
							'Añadí auditoría financiera global y por usuario, con detección de descuadres y corrección guiada.',
							'Reforcé la seguridad de la sesión y la precisión de los montos: decimales exactos e idempotencia en las órdenes.',
						],
						solutions: [
							{
								title: 'Auditoría con corrección',
								detail:
									'Compara apuntes y saldos, detecta descuadres y guía la reparación.',
							},
							{
								title: 'Órdenes sin duplicados',
								detail:
									'Cada operación lleva una clave de idempotencia; reintentar no mueve el dinero dos veces.',
							},
							{
								title: 'Saldos exactos',
								detail:
									'Montos y comisiones con precisión decimal, sin errores de redondeo.',
							},
							{
								title: 'Soporte en vivo',
								detail:
									'Conversaciones por canales, asignación de casos y actualizaciones en tiempo real.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'forochats',
						name: 'ForoChats',
						detail: 'Plataforma didáctica de cursos online.',
						participation: [
							'Mejoré el rendimiento de las consultas NoSQL en Firebase.',
							'Implementé por completo la subida de cursos a Bunny.net, con carga múltiple de archivos y visualización en streaming.',
							'Mantuve los formularios de la plataforma.',
						],
						solutions: [
							{
								title: 'Streaming de cursos',
								detail: 'Subida múltiple a Bunny.net y reproducción en streaming.',
							},
							{
								title: 'Rendimiento NoSQL',
								detail: 'Consultas de Firebase ajustadas para la plataforma.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'mundo-oriental',
						name: 'Mundo Oriental',
						logo: '/img/logos/mundo-oriental.png',
						detail:
							'Periódico digital con la actualidad de la ciudad, monetizado con artículos de pago.',
						participation: [
							'Desarrollé el proyecto completo a partir de los guidelines de UI/UX.',
							'Construí la vista pública y un CMS dedicado para gestionar todo el contenido.',
							'Agregué gestión de pagos manuales con los bancos nacionales.',
							'Implementé gestión de miembros y permisos.',
						],
						solutions: [
							{
								title: 'CMS a medida',
								detail: 'Gestión completa del contenido del periódico.',
							},
							{
								title: 'Pagos y permisos',
								detail: 'Cobros manuales con bancos nacionales y gestión de miembros.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'enviosmb',
						name: 'EnviosMB',
						logo: '/img/logos/enviosmb.png',
						detail:
							'Casillero internacional para gestionar compras en Estados Unidos y China con destino a Venezuela.',
						participation: [
							'Migré el sitio de una plantilla WordPress a Quasar v2 y lo desplegué en servidores EC2 propios para construir funcionalidades a medida.',
							'Implementé un API gateway de comprobación de pagos para Wells Fargo, PayPal y pagos en bolívares.',
							'Construí la gestión de pagos según el tipo de operación.',
							'Desarrollé la vista pública donde el cliente consulta la factura de su casillero y la paga para que la operación continúe.',
						],
						solutions: [
							{
								title: 'Migración a Quasar v2',
								detail: 'De plantilla WordPress a funcionalidades propias en EC2.',
							},
							{
								title: 'Gateway de pagos',
								detail: 'Comprobación con Wells Fargo, PayPal y pagos en bolívares.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'orinococrm',
						name: 'OrinocoCRM',
						logo: '/img/logos/orinocodev.png',
						detail:
							'CRM a medida para la pasarela de pagos OrinocoIO, con las funciones base que agilizan la atención al cliente.',
						participation: [
							'Desarrollé el CRM desde cero e integré la API oficial de WhatsApp Business de Meta.',
							'Implementé notificaciones por Telegram y mensajería multicanal por WhatsApp y Telegram.',
							'Organicé la aplicación por componentes.',
							'Construí la gestión de usuarios por grupos, con permisos heredados por cada persona.',
							'Calculé tiempos de respuesta comparando el mensaje del usuario con el del operador.',
							'Diseñé un sistema de respuestas automatizadas con plantillas de WhatsApp y respuestas dinámicas.',
							'Implementé eventos por keyword que disparan automatizaciones: autenticación desde WhatsApp en una plataforma externa, consulta de operaciones de OrinocoIO, tasas por moneda y hasta la realización de una operación por WhatsApp.',
						],
						solutions: [
							{
								title: 'Mensajería multicanal',
								detail: 'WhatsApp Business y Telegram en una sola bandeja.',
							},
							{
								title: 'Automatizaciones por keyword',
								detail: 'Eventos que consultan OrinocoIO y operan desde WhatsApp.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'api-pagos',
						name: 'API de pagos centralizada',
						detail:
							'API gateway en whitelist de las APIs financieras de los bancos nacionales, que centraliza las peticiones desde un solo servidor; EnviosMB y Cuantia lo consumen antes de recibir sus respuestas de comprobación.',
						participation: [
							'Elaboré todos los dashboards para gestionar los métodos de pago y las API keys centralizadas del sistema.',
							'Mi rol fue exclusivamente de frontend.',
						],
						solutions: [
							{
								title: 'Dashboards de operación',
								detail: 'Métodos de pago y API keys centralizadas en una sola vista.',
							},
						],
						repo: { visibility: 'private' },
					},
				],
			},
			{
				slug: 'glgfreight',
				name: 'GLG',
				meta: 'Global Logistic Group · Logística',
				period: '2025 — 2026',
				mark: 'GL',
				logo: '/img/logos/glg.png',
				context:
					'Correduría de carga con base en Stafford, Virginia; empresa de propiedad femenina y minoritaria certificada por NMSDC. Más de 11 años moviendo carga de todo tipo —incluida sobredimensionada y transfronteriza— por Norteamérica, con 99 % de entregas a tiempo y más de 100 000 cargas.',
				projects: [
					{
						slug: 'backoffice-legacy',
						name: 'Backoffice y landing legacy',
						team: true,
						detail:
							'Backoffice de la correduría y su landing legacy, con el panel de supervisión donde operaciones controla la carga.',
						participation: [
							'Mantuve el backoffice y la landing legacy con mejoras evolutivas continuas.',
							'Incorporé validaciones, formularios y flujos nuevos.',
							'Añadí controles al panel de supervisión.',
						],
						solutions: [
							{
								title: 'Validaciones y formularios',
								detail: 'Reglas nuevas en los flujos existentes del backoffice.',
							},
							{
								title: 'Controles de supervisión',
								detail: 'Panel con controles nuevos para el equipo de operaciones.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'nueva-landing',
						name: 'Nueva landing page',
						team: true,
						detail:
							'Landing de marketing construida desde las guías de UI/UX, optimizada para SEO, accesibilidad y rendimiento web.',
						participation: [
							'Desarrollé la landing completa a partir de las guías de UI/UX.',
							'Optimicé SEO, accesibilidad y rendimiento web.',
							'Integré Google Tag Manager para medir las acciones del usuario.',
						],
						solutions: [
							{
								title: 'Landing optimizada',
								detail: 'SEO, accesibilidad y rendimiento integrados desde el build.',
							},
							{
								title: 'Analítica con GTM',
								detail: 'Acciones del usuario medidas desde Google Tag Manager.',
							},
						],
						repo: { visibility: 'private' },
					},
				],
			},
			{
				slug: 'colegio-simon-bolivar',
				name: 'Colegio Simón Bolívar',
				meta: 'Educación · Sistema de gestión',
				period: '2026',
				mark: 'CS',
				logo: '/img/logos/colegio-simon-bolivar.png',
				context:
					'Institución educativa que necesitaba centralizar la gestión de estudiantes, representantes y finanzas. El sistema reemplaza procesos manuales y hojas de cálculo por flujos auditables.',
				projects: [
					{
						slug: 'sge',
						name: 'SGE — Sistema de Gestión Escolar',
						team: true,
						detail:
							'La administración del colegio vivía entre hojas de cálculo y tareas manuales. El SGE reúne estudiantes, representantes, mensualidades, cobros, adelantos, tasas y facturas en un solo panel, con permisos según el rol de cada persona.',
						participation: [
							'Construí toda la interfaz: acceso, navegación y cada área administrativa del sistema.',
							'Separé el sistema por áreas para que estudiantes, cobros y facturas se mantengan y evolucionen sin pisarse.',
							'Conecté las pantallas con los datos del colegio y dejé la aplicación lista para conectarse con el servidor.',
							'Ajusté lo que cada rol puede ver y hacer: administrador, director, manager y usuario.',
							'Escribí más de 50 pruebas automáticas con enfoque test-first: primero el comportamiento esperado, después la implementación.',
						],
						solutions: [
							{
								title: 'Áreas independientes',
								detail: 'Cada módulo se mantiene y amplía sin afectar a los demás.',
							},
							{
								title: 'Datos siempre al día',
								detail:
									'La información se guarda en caché y se refresca sola después de cada cambio.',
							},
							{
								title: 'Navegación ágil',
								detail:
									'Cada área carga solo cuando se abre y las búsquedas esperan a que termines de escribir.',
							},
							{
								title: 'Pruebas primero (TDD)',
								detail:
									'La suite replica la separación por áreas: respuestas de servicios, caché, validaciones y flujos completos, escritos antes de la implementación.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'cobros-facturacion',
						name: 'Cobros, adelantos y facturación',
						team: true,
						detail:
							'El día a día del colegio pasa por cobrar: mensualidades, pagos parciales, adelantos y facturas. Este módulo convierte esas reglas en un flujo guiado, con el estado de cada cobro y la tasa del día siempre a la vista.',
						participation: [
							'Generé los cobros de cada representante a partir de sus estudiantes y de la mensualidad vigente.',
							'Programé los estados de un cobro —pendiente, deuda, abonado, pagado y exonerado— y las reglas que evitan cobrar dos veces lo mismo.',
							'Hice que los adelantos se descuenten solos de los próximos cobros, del más antiguo al más reciente.',
							'Convertí cada pago y adelanto a bolívares con la tasa del Banco Central del día y dejé registro de cada operación.',
							'Guié el cierre del año escolar: aviso de que no se puede deshacer, promoción de estudiantes y cobros de inscripción.',
						],
						solutions: [
							{
								title: 'Adelantos que se descuentan solos',
								detail:
									'El saldo se aplica a los cobros siguientes en orden, sin cálculo manual.',
							},
							{
								title: 'Bolívares al día',
								detail: 'Cada operación queda convertida con la tasa del Banco Central del momento.',
							},
							{
								title: 'Facturas sin errores',
								detail: 'Solo se factura un cobro que esté completamente pagado.',
							},
							{
								title: 'Cierre de año acompañado',
								detail:
									'La pantalla explica qué va a pasar antes de confirmar un cierre irreversible.',
							},
						],
						repo: { visibility: 'private' },
					},
				],
			},
		],
	} as ProjectsCopy,

	tools: {
		eyebrow: 'Herramientas · Stack, método e IA',
		title: 'Con qué trabajo.',
		description:
			'Tecnología, método e IA para llevar un producto de la idea a producción: construir, medir y dejarlo en condiciones de seguir.',
		countLabel: 'herramientas',
		detailLabel: 'Para qué lo uso',
		tabsLabel: 'Grupos de herramientas',
		groups: [
			{
				slug: 'interface',
				title: 'Interfaz y diseño',
				note: 'Producto, componentes y diseño.',
				items: [
					{ name: 'Vue 3', use: 'Componentes y estado para productos interactivos.' },
					{ name: 'Quasar 2', use: 'SPA/PWA con Vue; base del SGE y OrinocoIO.' },
					{ name: 'Astro', use: 'Sitios y contenido estático; este portafolio.' },
					{ name: 'React / Next', use: 'Landings y dashboards de GLG.' },
					{ name: 'TypeScript', use: 'Tipos de extremo a extremo.' },
					{ name: 'Penpot', use: 'Diseño y prototipos open source, self-hosted.' },
				],
			},
			{
				slug: 'backend',
				title: 'Backend y datos',
				note: 'APIs, persistencia y mensajería.',
				items: [
					{ name: 'Node.js', use: 'Servicios y APIs.' },
					{ name: 'NestJS', use: 'APIs modulares con auth, validación y documentación.' },
					{ name: 'MongoDB', use: 'Base principal de las plataformas (Mongoose).' },
					{ name: 'MySQL', use: 'Datos relacionales cuando el dominio lo pide.' },
					{ name: 'Redis', use: 'Caché, colas y bloqueos.' },
					{ name: 'NATS + Socket.io', use: 'Mensajería entre servicios y tiempo real.' },
				],
			},
			{
				slug: 'infra',
				title: 'Infra y open source',
				note: 'Entornos, despliegue y operación con herramientas abiertas.',
				items: [
					{ name: 'Docker / Compose', use: 'Entornos y servicios self-hosted.' },
					{ name: 'AWS', use: 'EC2, S3 y SES para desplegar y operar.' },
					{ name: 'Despliegue', use: 'Vercel para estáticos; Dokploy para servicios.' },
					{ name: 'Linux', use: 'Servidores y operación.' },
					{ name: 'Git / GitHub', use: 'Historial, ramas y revisión.' },
				],
			},
			{
				slug: 'quality',
				title: 'Calidad y métricas',
				note: 'Pruebas, carga y latencia.',
				items: [
					{ name: 'TDD', use: 'Pruebas primero en dominio, servicios y flujos.' },
					{ name: 'Vitest / Jest', use: 'Suites automáticas; 54 specs en el SGE.' },
					{ name: 'Playwright', use: 'Flujos de interfaz y regresión.' },
					{ name: 'k6', use: 'Carga, estrés, soak, spike y breakpoint.' },
					{ name: 'Grafana', use: 'Métricas y paneles de servicio.' },
					{ name: 'p90 / p99', use: 'Latencia de cola, no solo el promedio.' },
				],
			},
			{
				slug: 'method',
				title: 'Método y arquitectura',
				note: 'Decisiones, límites y revisión.',
				items: [
					{ name: 'SDD', use: 'Especificación y criterios antes de construir.' },
					{ name: 'Vertical slicing', use: 'Cortes por capacidad, no por capa.' },
					{ name: 'Hexagonal', use: 'Dominio aislado; puertos y adaptadores.' },
					{ name: 'Clean code', use: 'Nombres, límites y funciones pequeñas.' },
					{ name: 'ADRs / docs', use: 'Decisiones y contexto documentados.' },
					{ name: 'Code review', use: 'Cambios pequeños y revisables.' },
				],
			},
			{
				slug: 'ai',
				title: 'IA y automatización',
				note: 'Agentes, skills y contexto.',
				items: [
					{ name: 'Oh My Pi (OMP)', use: 'Agente con LSP/DAP, subagentes y skills.' },
					{ name: 'Agent skills', use: 'Accesibilidad, rendimiento, SEO, seguridad y documentación.' },
					{ name: 'Context engineering', use: 'Contexto curado para que el modelo acierte.' },
				],
			},
		],
	},
};

export type HomeCopy = typeof es;

const en: HomeCopy = {
	meta: {
		title: 'Web product development',
		description:
			'Robert Caraballo’s portfolio: four years working with teams and clients to take products from idea to production, focused on delivery, clarity and results.',
	},
	hero: {
		eyebrow: 'Product development · Delivery',
		title: ['Clear ideas.', 'Real products.', 'No friction.'],
		lead: 'Four years working with teams and clients to take products from idea to production. I shape scope, prioritise what matters and make sure delivery is clear, on time and worth the effort.',
		primaryCta: "Let's talk",
		secondaryCta: 'See projects',
		portraitAlt: 'Temporary author portrait',
		stats: [
			{ label: 'Years of experience', value: '4' },
			{ label: 'Clients and companies', value: '9' },
			{ label: 'Focus', value: 'Delivery' },
		],
	},
	manifesto: {
		title: 'Speed starts in the design.',
		lead: 'Architecture, tolerance, traceability, servers, sustainability and cost. Decisions made before the first line and felt in the cost of every change.',
		cards: [
			{
				title: 'Architecture',
				detail: 'Boundaries, modules and contracts before the first component.',
			},
			{
				title: 'Tolerance',
				detail: 'Expected failures, retries and controlled degradation.',
			},
			{
				title: 'Traceability',
				detail: 'Logs, metrics and decisions that can be reconstructed.',
			},
			{
				title: 'Servers',
				detail: 'Environments, deployment and capacity with headroom.',
			},
			{
				title: 'Sustainability',
				detail: 'Documentation and debt under control to keep changing.',
			},
			{
				title: 'Costs',
				detail: 'Less friction and a cost per change you can defend.',
			},
		],
	},
	services: {
		title: 'What I build and how I can help.',
		description:
			'Web development services for projects that need a light, bilingual and maintainable foundation.',
		cta: 'See process',
		tabsLabel: 'Services',
		specimens: {
			build: {
				label: 'Build output',
				lines: [
					'$ npm run build',
					'├─ /index.html',
					'├─ /en/index.html',
					'├─ /es/index.html',
					'└─ /404.html',
					'',
					'4 pages · 0 hydration scripts',
				],
				note: 'The artifact is dist/. No process keeps running.',
			},
			scale: {
				label: 'The site’s real scale',
				rows: [
					{ meta: 'Display · 112 / 1.00 / −0.04', sample: 'Fast sites.' },
					{ meta: 'Headline · 56 / 1.05 / −0.032', sample: 'Experience and solutions.' },
					{ meta: 'Label · 11 / 0.10 em', sample: 'Projects · Solutions' },
				],
				note: 'Reduced samples; the values are the real ones.',
			},
			focus: {
				label: 'Try it: press Tab',
				action: "Let's talk",
				hint: 'The ring is the system’s real focus state.',
				swatches: [
					{ tone: 'accent', label: 'live accent · fill only' },
					{ tone: 'accent-text', label: 'deep accent · small text' },
				],
			},
			payload: {
				label: 'What this page ships',
				stats: [
					{ value: '04', label: 'routes of HTML written at build' },
					{ value: '01', label: 'page script: scroll and sheets' },
					{ value: '00', label: 'remote fonts or third-party requests' },
				],
				note: 'No images in this section. The CSS is a single sheet.',
			},
			seo: {
				label: 'The real head, not a summary',
				lines: [
					'<link rel="canonical"',
					'      href="{origin}/en/">',
					'<link rel="alternate" hreflang="en"',
					'      href="{origin}/en/">',
					'<link rel="alternate" hreflang="es"',
					'      href="{origin}/">',
					'<link rel="alternate" hreflang="x-default"',
					'      href="{origin}/">',
				],
			},
			docs: {
				label: 'What you get at handover',
				files: [
					{ name: 'AGENTS.md', role: 'rules and limits' },
					{ name: 'DESIGN.md', role: 'tokens and components' },
					{ name: 'docs/system-design.md', role: 'how it is built' },
					{ name: 'docs/decisions/', role: 'why it was decided that way' },
				],
			},
		},
		items: [
			{
				number: '01',
				slug: 'static',
				specimen: 'build',
				title: 'Static sites',
				description:
					'Astro generates the HTML at build time. Deployment is a directory of files, no server.',
				tags: ['Astro', 'SSG'],
			},
			{
				number: '02',
				slug: 'interface',
				specimen: 'scale',
				title: 'Interface design',
				description: 'Hierarchy, typography and tokens before writing components.',
				tags: ['Visual system', 'Tokens'],
			},
			{
				number: '03',
				slug: 'a11y',
				specimen: 'focus',
				title: 'Accessibility',
				description: 'Semantic HTML, keyboard navigation and checked contrast.',
				tags: ['WCAG', 'Keyboard'],
			},
			{
				number: '04',
				slug: 'performance',
				specimen: 'payload',
				title: 'Performance',
				description: 'Load budget, sized images and zero JavaScript by default.',
				tags: ['Core Web Vitals', 'Images'],
			},
			{
				number: '05',
				slug: 'seo',
				specimen: 'seo',
				title: 'Technical SEO',
				description: 'Canonical, hreflang and per-language metadata on every route.',
				tags: ['i18n', 'Metadata'],
			},
			{
				number: '06',
				slug: 'maintenance',
				specimen: 'docs',
				title: 'Maintenance',
				description: 'Minimal dependencies and documentation so the site keeps standing.',
				tags: ['Docs', 'Refactor'],
			},
		],
	},

	quotes: {
		title: 'Art and craft, not overengineering.',
		items: [
			{
				reflection: 'Taking away is also a way of caring for what remains.',
				quote:
					'Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.',
				author: 'Antoine de Saint-Exupéry',
				work: 'Terre des hommes, 1939',
			},
			{
				reflection: 'The obvious is copied; the meaningful is decided.',
				quote: 'Simplicity is about subtracting the obvious and adding the meaningful.',
				author: 'John Maeda',
				work: 'The Laws of Simplicity, 2006',
			},
			{
				reflection: 'Form does not compete with use: it makes it visible.',
				quote: 'Form ever follows function.',
				author: 'Louis Sullivan',
				work: 'The Tall Office Building Artistically Considered, 1896',
			},
			{
				reflection: 'What neither serves nor moves only takes up space.',
				quote:
					'Have nothing in your houses that you do not know to be useful or believe to be beautiful.',
				author: 'William Morris',
				work: 'The Beauty of Life, 1880',
			},
			{
				reflection: 'Art does not decorate what is already visible: it reveals what was there.',
				quote: 'Art does not reproduce the visible; rather, it makes it visible.',
				author: 'Paul Klee',
				work: 'Schöpferische Konfession, 1920',
			},
		],
	},

	process: {
		title: 'How do I work?',
		description:
			'Four moments to take an idea to production without losing the thread: understand the business, agree on scope, build in parts and measure what ships.',
		cta: 'Tell me about your project',
		youLabel: 'You',
		meLabel: 'Me',
		closing: {
			lead: 'The problem first.',
			tail: 'Then the product.',
		},
		rows: [
			{
				title: 'I understand the business',
				give: 'You get: the clear problem',
				you: 'You tell me the goal, who uses it and what cannot fail.',
				me: 'I ask, organise and hand the problem back in one sentence we all share.',
			},
			{
				title: 'We agree on scope',
				give: 'You get: priorities and a plan',
				you: 'You decide what is urgent, what waits and how much can be invested.',
				me: 'I propose a first delivery, the risks and a realistic date.',
			},
			{
				title: 'We build in parts',
				give: 'You get: a working product',
				you: 'You review each step and give feedback on time.',
				me: 'I build with the team, show before closing and adjust what is needed.',
			},
			{
				title: 'We measure and sustain',
				give: 'You get: the product in production',
				you: 'You see what improved and decide the next step.',
				me: 'I deploy, measure, document and leave the team ready to keep going.',
			},
		],
	},

	contact: {
		eyebrow: "Let's build together",
		title: 'Your next site starts with a conversation.',
		description:
			'From a first version to a foundation that can grow. I work with businesses and people who need clarity on the problem before choosing the technology.',
		badge: 'Availability',
		subheading: 'Make room for the next step.',
		detail:
			"Tell me what you're building and where you need a hand. I reply by email.",
		meta: [
			{ label: 'Focus', value: 'Static and bilingual sites' },
			{ label: 'Method', value: 'Design and code in the same process' },
		],
		form: {
			eyebrow: 'Email me',
			lead: 'An idea. A first version. A site of your own.',
			nameLabel: 'Name',
			namePlaceholder: 'Your name',
			emailLabel: 'Email',
			emailPlaceholder: 'you@email.com',
			messageLabel: 'Message',
			messagePlaceholder: 'What you need and for when',
			submit: 'Send message',
			errors: {
				name: 'Enter your name.',
				email: 'Enter a valid email address.',
				message: 'Write a message.',
			},
			status:
				'Your email client opened with the message. If it didn’t, use the link below.',
			unconfigured: 'Sending is not configured yet.',
			fallbackPrefix: 'Or email me at',
		},
	},
	about: {
		greeting: "Hi, I'm",
		paragraphs: [
			'I’ve spent four years working with teams and clients to take products from idea to production: payments, school management, logistics and commerce. I shape scope and priorities, and make sure everyone understands what is being built and why.',
			'I plan before building, communicate without jargon and leave the work ready to keep going without me. I care that the product performs and that the investment is worth it. If you need someone to organise, support the client and hold delivery together, write to me.',
		],
		cta: 'Email me',
	},
	profile: {
		contactEyebrow: 'Contact',
		contactLead: "Have a project in mind? Let's talk on the networks.",
		emailLabel: 'Email me',
		linkedin: 'LinkedIn',
		github: 'GitHub',
	},
	projects: {
		eyebrow: 'Projects · Solutions',
		title: 'Experience and solutions.',
		description:
			'Three companies: OrinocoDev and its clients, GLG and Colegio Simón Bolívar.',
		experienceLabel: 'Companies',
		projectsLabel: 'Projects',
		participationLabel: 'My participation',
		solutionsLabel: 'Solutions',
		repoPrivateLabel: 'Private repo',
		repoPublicLabel: 'Public repo',
		teamLabel: 'Team project',
		cta: "Let's talk",
		items: [
			{
				slug: 'orinocodev',
				name: 'OrinocoDev',
				meta: 'Development studio · Clients',
				period: '2022 — 2026',
				mark: 'OD',
				logo: '/img/logos/orinocodev.png',
				context: 'A development studio: the clients I served.',
				projects: [
					{
						slug: 'cuantia',
						name: 'Cuantia',
						logo: '/img/logos/cuantia.png',
						detail:
							'Regional e-commerce for home products, with an in-person app for managing orders and automated payment verification.',
						participation: [
							'Optimized catalog loading and redesigned its UI/UX inside the app.',
							'Integrated automated payment verification against the centralized payments API and the national bank.',
							'Built a waiter ordering system for in-person orders.',
							'Integrated PayPal payments.',
							'Maintained the catalog and handled the continuous addition of new products.',
							'Managed the repository and deployments on AWS EC2.',
						],
						solutions: [
							{
								title: 'Automated payment verification',
								detail: 'Connected to the centralized payments API and the national bank.',
							},
							{
								title: 'Waiter ordering system',
								detail: 'In-person orders wired into the app flow.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'orinocoio',
						name: 'OrinocoIO',
						logo: '/img/logos/orinocoio.png',
						detail:
							'A gateway for sending and receiving cryptocurrencies and currencies. Its second version — new frontend and backend — was completed but never reached production: it unified accounts, operations, ads, auditing and support in one platform.',
						participation: [
							'Shipped features to production and set up their monitoring.',
							'Built the second version of the frontend and backend: accounts, operations, ads, auditing and support.',
							'Implemented the operations flow with balances, fees and ad liquidity, keeping the money from drifting out of balance.',
							'Added financial auditing across the platform and per user, with imbalance detection and guided correction.',
							'Hardened session security and amount precision: exact decimals and idempotent orders.',
						],
						solutions: [
							{
								title: 'Auditing with correction',
								detail:
									'Compares entries and balances, detects imbalances and guides the repair.',
							},
							{
								title: 'Orders without duplicates',
								detail:
									'Every operation carries an idempotency key; retrying never moves money twice.',
							},
							{
								title: 'Exact balances',
								detail:
									'Amounts and fees use decimal precision, without rounding errors.',
							},
							{
								title: 'Live support',
								detail:
									'Channel-based conversations, case assignment and real-time updates.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'forochats',
						name: 'ForoChats',
						detail: 'An educational platform for online courses.',
						participation: [
							'Improved NoSQL query performance in Firebase.',
							'Implemented the complete course upload pipeline to Bunny.net, including multi-file upload and streaming playback.',
							'Maintained the platform’s forms.',
						],
						solutions: [
							{
								title: 'Course streaming',
								detail: 'Multi-file upload to Bunny.net with streaming playback.',
							},
							{
								title: 'NoSQL performance',
								detail: 'Firebase queries tuned for the platform.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'mundo-oriental',
						name: 'Mundo Oriental',
						logo: '/img/logos/mundo-oriental.png',
						detail:
							'A digital newspaper with the city’s current affairs, monetized through paid articles.',
						participation: [
							'Built the whole project from the UI/UX guidelines.',
							'Developed the public site and a dedicated CMS to manage all content.',
							'Added manual payment handling with the national banks.',
							'Implemented member management and permissions.',
						],
						solutions: [
							{
								title: 'Custom CMS',
								detail: 'Full control over the newspaper’s content.',
							},
							{
								title: 'Payments and permissions',
								detail: 'Manual national-bank payments and member management.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'enviosmb',
						name: 'EnviosMB',
						logo: '/img/logos/enviosmb.png',
						detail:
							'An international mailbox for managing purchases from the United States and China shipped to Venezuela.',
						participation: [
							'Migrated the site from a WordPress template to Quasar v2 and deployed it on dedicated EC2 servers to build custom features.',
							'Implemented a payment verification API gateway for Wells Fargo, PayPal and bolívar payments.',
							'Built payment handling by operation type.',
							'Developed the public view where a customer checks their mailbox invoice and pays it so the operation can proceed.',
						],
						solutions: [
							{
								title: 'Quasar v2 migration',
								detail: 'From a WordPress template to custom features on EC2.',
							},
							{
								title: 'Payments gateway',
								detail: 'Verification with Wells Fargo, PayPal and bolívar payments.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'orinococrm',
						name: 'OrinocoCRM',
						logo: '/img/logos/orinocodev.png',
						detail:
							'A custom CRM for the OrinocoIO payment gateway, covering the core functions that speed up customer support.',
						participation: [
							'Built the CRM from scratch and integrated Meta’s official WhatsApp Business API.',
							'Implemented Telegram notifications and multichannel messaging over WhatsApp and Telegram.',
							'Organized the application by components.',
							'Built user management by groups, with permissions inherited by each member.',
							'Measured response times by comparing the customer’s message with the operator’s.',
							'Designed an automated reply system with WhatsApp templates and dynamic responses.',
							'Implemented keyword events that trigger automations: signing in from WhatsApp to an external platform, checking OrinocoIO operations, current currency rates and even placing an operation over WhatsApp.',
						],
						solutions: [
							{
								title: 'Multichannel messaging',
								detail: 'WhatsApp Business and Telegram in one inbox.',
							},
							{
								title: 'Keyword automations',
								detail: 'Events that query OrinocoIO and operate from WhatsApp.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'api-pagos',
						name: 'Centralized payments API',
						detail:
							'An API gateway whitelisted with the financial APIs of the national banks, centralizing requests on a single server; EnviosMB and Cuantia consume it before receiving their verification responses.',
						participation: [
							'Built every dashboard for managing the payment methods and the system’s centralized API keys.',
							'My role was frontend only.',
						],
						solutions: [
							{
								title: 'Operations dashboards',
								detail: 'Payment methods and centralized API keys in one view.',
							},
						],
						repo: { visibility: 'private' },
					},
				],
			},
			{
				slug: 'glgfreight',
				name: 'GLG',
				meta: 'Global Logistic Group · Logistics',
				period: '2025 — 2026',
				mark: 'GL',
				logo: '/img/logos/glg.png',
				context:
					'Freight brokerage based in Stafford, VA; woman-owned and NMSDC-certified minority-owned. 11+ years moving freight of all kinds — including over-dimension and cross-border — across North America, with 99% on-time delivery and 100K+ loads moved.',
				projects: [
					{
						slug: 'backoffice-legacy',
						name: 'Backoffice and legacy landing',
						team: true,
						detail:
							'The brokerage’s backoffice and its legacy landing page, including the supervision panel operations uses to control freight.',
						participation: [
							'Maintained the backoffice and legacy landing with continuous evolutionary improvements.',
							'Added new validations, forms and workflows.',
							'Extended the supervision panel with new controls.',
						],
						solutions: [
							{
								title: 'Validations and forms',
								detail: 'New rules across the backoffice’s existing flows.',
							},
							{
								title: 'Supervision controls',
								detail: 'New controls for the operations team panel.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'nueva-landing',
						name: 'New landing page',
						team: true,
						detail:
							'A marketing landing built from the UI/UX guidelines and optimized for SEO, accessibility and web performance.',
						participation: [
							'Built the entire landing from the UI/UX guidelines.',
							'Optimized SEO, accessibility and web performance.',
							'Integrated Google Tag Manager to track user actions.',
						],
						solutions: [
							{
								title: 'Optimized landing',
								detail: 'SEO, accessibility and performance built in from the start.',
							},
							{
								title: 'GTM analytics',
								detail: 'User actions tracked from Google Tag Manager.',
							},
						],
						repo: { visibility: 'private' },
					},
				],
			},
			{
				slug: 'colegio-simon-bolivar',
				name: 'Colegio Simón Bolívar',
				meta: 'Education · Management system',
				period: '2026',
				mark: 'CS',
				logo: '/img/logos/colegio-simon-bolivar.png',
				context:
					'A school that needed to centralize student, guardian and financial management. The system replaces manual processes and spreadsheets with auditable flows.',
				projects: [
					{
						slug: 'sge',
						name: 'SGE — School Management System',
						team: true,
						detail:
							'The school’s administration ran on spreadsheets and manual work. SGE brings students, guardians, tuition, charges, advances, rates and invoices into one dashboard, with permissions for each role.',
						participation: [
							'Built the entire interface: sign-in, navigation and every administrative area of the system.',
							'Split the system by area so students, charges and invoices can be maintained and grow without stepping on each other.',
							'Connected the screens to the school’s data and left the app ready to connect to the server.',
							'Adjusted what each role can see and do: admin, director, manager and user.',
							'Wrote more than 50 automated tests with a test-first approach: the expected behaviour first, then the implementation.',
						],
						solutions: [
							{
								title: 'Independent areas',
								detail:
									'Each module is maintained and extended without affecting the others.',
							},
							{
								title: 'Data always up to date',
								detail:
									'Information is cached and refreshes itself after every change.',
							},
							{
								title: 'Fast navigation',
								detail:
									'Each area loads only when opened, and searches wait until you stop typing.',
							},
							{
								title: 'Tests first (TDD)',
								detail:
									'The suite mirrors the system’s separation by area: service responses, cache, validations and full flows, written before the implementation.',
							},
						],
						repo: { visibility: 'private' },
					},
					{
						slug: 'cobros-facturacion',
						name: 'Charges, advances and invoicing',
						team: true,
						detail:
							'The school’s daily work runs on billing: tuition, partial payments, advances and invoices. This module turns those rules into a guided flow, with each charge’s status and the day’s rate always in sight.',
						participation: [
							'Generated each guardian’s charges from their students and the current tuition amount.',
							'Implemented the charge states — pending, debt, partially paid, paid and exempt — and the rules that prevent charging twice for the same thing.',
							'Made advances deduct automatically from the next charges, oldest first.',
							'Converted every payment and advance to bolívares at the day’s Central Bank rate and kept a record of each operation.',
							'Guided the school-year close: a warning that it cannot be undone, student promotion and enrolment charges.',
						],
						solutions: [
							{
								title: 'Advances that settle themselves',
								detail:
									'The balance applies to the next charges in order, with no manual math.',
							},
							{
								title: 'Bolívares up to date',
								detail: 'Every operation is converted at the Central Bank rate of the moment.',
							},
							{
								title: 'Invoices without mistakes',
								detail: 'Only a fully paid charge can be invoiced.',
							},
							{
								title: 'A guided year close',
								detail:
									'The screen explains what will happen before confirming an irreversible close.',
							},
						],
						repo: { visibility: 'private' },
					},
				],
			},
		],
	} as ProjectsCopy,

	tools: {
		eyebrow: 'Tools · Stack, method and AI',
		title: 'What I work with.',
		description:
			'Technology, method and AI to take a product from idea to production: build, measure and leave it ready to keep going.',
		countLabel: 'tools',
		detailLabel: 'What I use it for',
		tabsLabel: 'Tool groups',
		groups: [
			{
				slug: 'interface',
				title: 'Interface and design',
				note: 'Product, components and design.',
				items: [
					{ name: 'Vue 3', use: 'Components and state for interactive products.' },
					{ name: 'Quasar 2', use: 'Vue SPA/PWA; the base of SGE and OrinocoIO.' },
					{ name: 'Astro', use: 'Static sites and content; this portfolio.' },
					{ name: 'React / Next', use: 'GLG landings and dashboards.' },
					{ name: 'TypeScript', use: 'End-to-end types.' },
					{ name: 'Penpot', use: 'Open-source design and prototypes, self-hosted.' },
				],
			},
			{
				slug: 'backend',
				title: 'Backend and data',
				note: 'APIs, persistence and messaging.',
				items: [
					{ name: 'Node.js', use: 'Services and APIs.' },
					{ name: 'NestJS', use: 'Modular APIs with auth, validation and docs.' },
					{ name: 'MongoDB', use: 'Main database of the platforms (Mongoose).' },
					{ name: 'MySQL', use: 'Relational data when the domain asks for it.' },
					{ name: 'Redis', use: 'Cache, queues and locks.' },
					{ name: 'NATS + Socket.io', use: 'Service messaging and real time.' },
				],
			},
			{
				slug: 'infra',
				title: 'Infra and open source',
				note: 'Environments, deployment and operations with open tools.',
				items: [
					{ name: 'Docker / Compose', use: 'Environments and self-hosted services.' },
					{ name: 'AWS', use: 'EC2, S3 and SES to deploy and operate.' },
					{ name: 'Deployment', use: 'Vercel for static; Dokploy for services.' },
					{ name: 'Linux', use: 'Servers and operations.' },
					{ name: 'Git / GitHub', use: 'History, branches and review.' },
				],
			},
			{
				slug: 'quality',
				title: 'Quality and metrics',
				note: 'Tests, load and latency.',
				items: [
					{ name: 'TDD', use: 'Tests first in domain, services and flows.' },
					{ name: 'Vitest / Jest', use: 'Automated suites; 54 specs in SGE.' },
					{ name: 'Playwright', use: 'UI flows and regression.' },
					{ name: 'k6', use: 'Load, stress, soak, spike and breakpoint.' },
					{ name: 'Grafana', use: 'Service metrics and dashboards.' },
					{ name: 'p90 / p99', use: 'Tail latency, not just the average.' },
				],
			},
			{
				slug: 'method',
				title: 'Method and architecture',
				note: 'Decisions, boundaries and review.',
				items: [
					{ name: 'SDD', use: 'Specification and criteria before building.' },
					{ name: 'Vertical slicing', use: 'Slices by capability, not layer.' },
					{ name: 'Hexagonal', use: 'Isolated domain; ports and adapters.' },
					{ name: 'Clean code', use: 'Names, boundaries and small functions.' },
					{ name: 'ADRs / docs', use: 'Documented decisions and context.' },
					{ name: 'Code review', use: 'Small, reviewable changes.' },
				],
			},
			{
				slug: 'ai',
				title: 'AI and automation',
				note: 'Agents, skills and context.',
				items: [
					{ name: 'Oh My Pi (OMP)', use: 'Agent with LSP/DAP, subagents and skills.' },
					{ name: 'Agent skills', use: 'Accessibility, performance, SEO, security and documentation.' },
					{ name: 'Context engineering', use: 'Curated context so the model gets it right.' },
				],
			},
		],
	},
};

export const homeCopy: Record<Locale, HomeCopy> = { es, en };
