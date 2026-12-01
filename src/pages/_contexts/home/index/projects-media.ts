import type { ImageMetadata } from 'astro';

/**
 * Project covers, keyed by `ProjectCopy.slug`.
 *
 * To publish one: save `src/assets/projects/<slug>.webp` (1600 × 1000 or
 * larger, 16:10), import it here and add the entry. Add the matching
 * `coverAlt` to the project in BOTH locales of `i18n.ts`; without alt the
 * component keeps the designed plate instead of showing the image.
 */
export const projectCovers: Partial<Record<string, ImageMetadata>> = {};

/** Monogram on the fallback plate when the project has no cover. */
export const projectMarks: Record<string, string> = {
	cuantia: 'CU',
	orinocoio: 'OI',
	forochats: 'FC',
	'mundo-oriental': 'MO',
	enviosmb: 'EM',
	orinococrm: 'CRM',
	'api-pagos': 'API',
	'backoffice-legacy': 'BO',
	'nueva-landing': 'NL',
	sge: 'SGE',
	'cobros-facturacion': 'CF',
};
