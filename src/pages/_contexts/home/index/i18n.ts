import type { ImageMetadata } from 'astro';
import sincronisaLogo from '@/assets/logos/sincronisa.webp';
import orinocodevLogo from '@/assets/logos/orinocodev.png';
import cuantiaLogo from '@/assets/logos/cuantia.png';
import orinocoioLogo from '@/assets/logos/orinocoio.png';
import mundoOrientalLogo from '@/assets/logos/mundo-oriental.png';
import enviosmbLogo from '@/assets/logos/enviosmb.png';
import apiPagosLogo from '@/assets/logos/api-pagos.png';
import glgLogo from '@/assets/logos/glg.png';
import colegioSimonBolivarLogo from '@/assets/logos/colegio-simon-bolivar.png';

/** Project entries render only the fields they carry, so real data can land
 *  client by client without placeholder copy. */
interface ProjectSolution {
	title: string;
	detail: string;
}

interface ProjectCopy {
	slug: string;
	name: string;
	url?: string;
	instagram?: string[];
	detail?: string;
	participation?: string[];
	solutions?: ProjectSolution[];
	logo?: string | ImageMetadata;
}

interface CompanyCopy {
	slug: string;
	name: string;
	url?: string;
	meta: string;
	period?: string;
	mark: string;
	logo?: string | ImageMetadata;
	instagram?: string[];
	context?: string;
	projects: ProjectCopy[];
}

interface ProjectsCopy {
	eyebrow: string;
	title: string;
	description: string;
	privacyNote: string;
	siteLabel: string;
	experienceLabel: string;
	projectsLabel: string;
	projectLabel: string;
	participationLabel: string;
	solutionsLabel: string;
	cta: string;
	items: CompanyCopy[];
}

/**
 * Home copy. Every user-visible string lives here, in Spanish.
 * Laid out to mirror the reference composition in `docs/visual-reference.md`.
 */
const es = {
	meta: {
		title: 'Producto web de la idea a producción',
		description:
			'Portafolio de Robert Caraballo: casi cinco años trabajando con equipos y clientes para llevar productos de la idea a producción, con foco en entrega, claridad y resultados.',
	},
	hero: {
		eyebrow: 'Desarrollo de producto · Entrega',
		title: ['Ideas claras.', 'Producto real.', 'Sin fricción.'],
		lead: 'Casi cinco años trabajando con equipos y clientes para llevar productos de la idea a producción. Ordeno el alcance, priorizo lo que importa y cuido que la entrega llegue clara y a tiempo, y que el esfuerzo rinda.',
		primaryCta: 'Hablemos',
		secondaryCta: 'Ver proyectos',
		portraitAlt: 'Retrato provisional del autor',
		stats: [
			{ label: 'Años de experiencia', value: 'casi 5' },
			{ label: 'Empresas', value: '3' },
			{ label: 'Proyectos', value: '10' },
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
	quotes: {
		title: 'Arte y oficio, no sobreingeniería.',
		pauseLabel: 'Pausar citas',
		resumeLabel: 'Reanudar citas',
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
			'Cuéntame qué estás construyendo y dónde necesitas una mano. Respondo por chat.',
		meta: [
			{
				label: 'Enfoque',
				value:
					'Ingeniería de producto: arquitectura, API, datos y despliegue con el mismo estándar en cada capa',
			},
			{ label: 'Método', value: 'Diseño y código en el mismo proceso' },
			{
				label: 'Entrega',
				value: 'Código tipado, probado y documentado; el proyecto sigue en pie sin mí',
			},
		],
		chat: {
			eyebrow: 'Chat directo',
			lead: 'Una idea. Una primera versión. Un sitio propio.',
			cta: 'Abrir chat',
			asyncNote:
				'Si no respondo al momento, deja tu nombre y email en el chat; si quieres, añade tu WhatsApp. Te escribo luego.',
			note: 'También puedes escribirme a',
		},
	},
	about: {
		greeting: 'Hola, soy',
		paragraphs: [
			'Llevo casi cinco años trabajando con equipos y clientes para llevar productos de la idea a producción: pagos, gestión escolar, logística y comercio. Ordeno el alcance y las prioridades, y cuido que todos entiendan qué se construye y por qué.',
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
		privacyNote:
			'Repositorios privados de cada empresa · Equipos de 2 personas como máximo.',
		siteLabel: 'Sitio web',
		experienceLabel: 'Empresas',
		projectsLabel: 'Proyectos',
		projectLabel: 'Proyecto',
		participationLabel: 'Mi participación',
		solutionsLabel: 'Soluciones',
		cta: 'Hablemos',
		items: [
			{
				slug: 'orinocodev',
				name: 'OrinocoDev',
				meta: 'Estudio de desarrollo · Clientes',
				period: '2022 — 2026',
				mark: 'OD',
				logo: orinocodevLogo,
				instagram: ['https://www.instagram.com/orinoco_dev/'],
				context: 'Estudio de desarrollo: los clientes a los que di servicio.',
				projects: [
					{
						slug: 'cuantia',
						name: 'Cuantia',
						url: 'https://mobile.cuantia.io/',
						logo: cuantiaLogo,
						instagram: [
							'https://www.instagram.com/cuantia.io/',
							'https://www.instagram.com/cuantiaexpress/',
						],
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
					},
					{
						slug: 'orinocoio',
						name: 'OrinocoIO',
						logo: orinocoioLogo,
						instagram: ['https://www.instagram.com/orinoco.io/'],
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
					},
					{
						slug: 'forochats',
						name: 'ForoChats',
						logo: '/img/logos/forochats.svg',
						instagram: ['https://www.instagram.com/forochats/'],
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
					},
					{
						slug: 'mundo-oriental',
						name: 'Mundo Oriental',
						logo: mundoOrientalLogo,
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
					},
					{
						slug: 'enviosmb',
						name: 'EnviosMB',
						url: 'https://enviosmb.com/',
						logo: enviosmbLogo,
						instagram: ['https://www.instagram.com/enviosmb_/'],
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
					},
					{
						slug: 'orinococrm',
						name: 'OrinocoCRM',
						logo: orinocodevLogo,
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
					},
					{
						slug: 'api-pagos',
						name: 'API de pagos centralizada',
						logo: apiPagosLogo,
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
					},
					{
						slug: 'sincronisa',
						name: 'SincronISA - API Valery',
						logo: sincronisaLogo,
						detail:
							'Proyecto de OrinocoDev. El alcance, la participación y las soluciones están pendientes de documentar.',
					},
				],
			},
			{
				slug: 'glgfreight',
				name: 'GLG',
				url: 'https://www.glgfreight.com/',
				meta: 'Global Logistic Group · Logística',
				period: '2025 — 2026',
				mark: 'GL',
				logo: glgLogo,
				instagram: ['https://www.instagram.com/globallogisticsgroupllc/'],
				context:
					'Correduría de carga con base en Stafford, Virginia; empresa de propiedad femenina y minoritaria certificada por NMSDC. Más de 11 años moviendo carga de todo tipo —incluida sobredimensionada y transfronteriza— por Norteamérica, con 99 % de entregas a tiempo y más de 100 000 cargas.',
				projects: [
					{
						slug: 'backoffice-landing',
						name: 'Backoffice y landing',
						detail:
							'Backoffice de la correduría y su landing, con el panel de supervisión donde operaciones controla la carga. La landing pasó de su versión legacy a una nueva construida desde las guías de UI/UX y optimizada para SEO, accesibilidad y rendimiento web.',
						participation: [
							'Mantuve el backoffice y la landing legacy con mejoras evolutivas continuas.',
							'Incorporé validaciones, formularios y flujos nuevos.',
							'Añadí controles al panel de supervisión.',
							'Desarrollé la nueva landing completa a partir de las guías de UI/UX.',
							'Optimicé SEO, accesibilidad y rendimiento web.',
							'Integré Google Tag Manager para medir las acciones del usuario.',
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
							{
								title: 'Landing optimizada',
								detail: 'SEO, accesibilidad y rendimiento integrados desde el build.',
							},
							{
								title: 'Analítica con GTM',
								detail: 'Acciones del usuario medidas desde Google Tag Manager.',
							},
						],
					},
				],
			},
			{
				slug: 'colegio-simon-bolivar',
				name: 'Colegio Simón Bolívar',
				meta: 'Educación · Sistema de gestión',
				period: '2026',
				mark: 'CS',
				logo: colegioSimonBolivarLogo,
				instagram: ['https://www.instagram.com/ueip.simonbolivar/'],
				context:
					'Institución educativa que necesitaba centralizar la gestión de estudiantes, representantes y finanzas. El sistema reemplaza procesos manuales y hojas de cálculo por flujos auditables.',
				projects: [
					{
						slug: 'sge',
						name: 'SGE — Sistema de Gestión Escolar',
						detail:
							'La administración del colegio vivía entre hojas de cálculo y tareas manuales. El SGE reúne estudiantes, representantes, mensualidades, cobros, adelantos, tasas y facturas en un solo panel, con permisos según el rol de cada persona. La gestión de cobros convierte esas reglas en un flujo guiado, con el estado de cada cobro y la tasa del día a la vista.',
						participation: [
							'Construí toda la interfaz: acceso, navegación y cada área administrativa del sistema.',
							'Separé el sistema por áreas para que estudiantes, cobros y facturas se mantengan y evolucionen sin pisarse.',
							'Conecté las pantallas con los datos del colegio y dejé la aplicación lista para conectarse con el servidor.',
							'Ajusté lo que cada rol puede ver y hacer: administrador, director, manager y usuario.',
							'Escribí más de 50 pruebas automáticas con enfoque test-first: primero el comportamiento esperado, después la implementación.',
							'Generé los cobros de cada representante a partir de sus estudiantes y de la mensualidad vigente.',
							'Programé los estados de un cobro —pendiente, deuda, abonado, pagado y exonerado— y las reglas que evitan cobrar dos veces lo mismo.',
							'Hice que los adelantos se descuenten solos de los próximos cobros, del más antiguo al más reciente.',
							'Convertí cada pago y adelanto a bolívares con la tasa del Banco Central del día y dejé registro de cada operación.',
							'Guié el cierre del año escolar: aviso de que no se puede deshacer, promoción de estudiantes y cobros de inscripción.',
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
				lead: 'Llevo un producto de la pantalla a producción en un solo stack: Vue/Quasar para la app, Astro para el contenido.',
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
				lead: 'Miro el dominio antes que el CRUD: APIs modulares con auth, validación y mensajería en tiempo real.',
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
				lead: 'Despliego en Vercel lo estático y en Dokploy o AWS lo que necesita servidor.',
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
				lead: 'Pruebas primero y carga antes de dar por terminado: 54 specs en el SGE, k6 para el estrés.',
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
				lead: 'Corto por capacidad, no por capa: SDD antes de codificar y ADRs para que la decisión sobreviva.',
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
				lead: 'Agentes con contexto curado: skills para a11y, rendimiento, SEO y seguridad, revisando con LSP antes de cerrar.',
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

export const homeCopy: HomeCopy = es;
