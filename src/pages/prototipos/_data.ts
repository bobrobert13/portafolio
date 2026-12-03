export interface Reference {
	name: string;
	field: string;
	take: string;
}

/**
 * Datos de muestra para comparar las dos estructuras.
 * La lista definitiva la aporta el autor antes de integrar la sección.
 */
export const references: Reference[] = [
	{
		name: 'Martin Fowler',
		field: 'Arquitectura · Refactoring',
		take: 'Nombrar el patrón y el límite antes de escribir la capa.',
	},
	{
		name: 'Kent Beck',
		field: 'Pruebas · TDD',
		take: 'Primero la prueba que falla; después el código que la hace pasar.',
	},
	{
		name: 'Sandi Metz',
		field: 'Diseño · OOP',
		take: 'Objetos pequeños, mensajes claros y dependencias que se inyectan.',
	},
	{
		name: 'Rich Harris',
		field: 'Interfaz · Reactividad',
		take: 'Mover al build lo que el navegador no debería pagar.',
	},
	{
		name: 'Evan You',
		field: 'Vue · Herramientas',
		take: 'Una API pequeña y predecible antes que una configurable.',
	},
	{
		name: 'Fred K. Schott',
		field: 'Astro · Contenido',
		take: 'Enviar HTML primero; el JavaScript es la excepción.',
	},
	{
		name: 'Heydon Pickering',
		field: 'Accesibilidad',
		take: 'La interfaz empieza en el teclado y en el HTML.',
	},
	{
		name: 'Julia Evans',
		field: 'Documentación · Aprendizaje',
		take: 'Escribir para entender; explicar el coste es parte del trabajo.',
	},
];

export const sampleNote = 'Lista de muestra. La definitiva la pones tú.';
