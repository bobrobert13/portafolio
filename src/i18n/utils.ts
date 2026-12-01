import { defaultLocale, locales, type Locale } from '@/config';

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function getLocaleFromPath(pathname: string): Locale {
  const [, first] = pathname.split('/');
  return isLocale(first) ? first : defaultLocale;
}

/**
 * Builds the localized URL for a route path. Pure on purpose: it runs in Astro
 * components and inside Vue islands, where `astro:i18n` helpers are unavailable.
 *
 * The default locale lives at the root; the other locales keep a prefix.
 *
 * `localePath('es')` -> `/`
 * `localePath('es', 'projects')` -> `/projects/`
 * `localePath('en')` -> `/en/`
 * `localePath('en', 'projects')` -> `/en/projects/`
 */
export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const base = locale === defaultLocale ? '' : `/${locale}`;
  if (!clean) return base ? `${base}/` : '/';
  return `${base}/${clean}/`;
}

export function alternateLocale(locale: Locale): Locale {
  return locales.find((candidate) => candidate !== locale) ?? defaultLocale;
}
