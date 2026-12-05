import { env } from './env';

/** Supported locales. The folder names under `src/pages/` must match these. */
export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

/** Spanish is the default: `/` redirects here and it is the x-default hreflang. */
export const defaultLocale: Locale = 'es';

/**
 * Non-translatable site configuration. Copy that changes per language lives in
 * `src/i18n/ui.ts` (shared chrome) or in each page slice's `i18n.ts`.
 */
export const site = {
  /** Brand shown in the header, footer, og:site_name and WebSite schema. */
  name: env.siteName,
  /** Person behind the brand. Used in titles, Person schema and copyright. */
  author: 'Robert Caraballo',
  url: env.siteUrl,
  contactEmail: env.contactEmail,
  /**
   * Language switcher in the header. Off while the English copy is under
   * review: the English routes stay built and linked by `hreflang`, but the
   * header offers no way to switch.
   */
  showLocaleSwitcher: false,
  /** Tawk.to live chat. The property and widget ids are public. */
  chat: {
    propertyId: '6b133afe69c4513d07916d08',
    widgetId: '1k91hssnu',
    scriptUrl: 'https://embed.tawk.to/6b133afe69c4513d07916d08/1k91hssnu',
    directUrl: 'https://tawk.to/chat/6b133afe69c4513d07916d08/1k91hssnu',
  },
  socials: {
    linkedin:
      'https://www.linkedin.com/in/robert-caraballo-trebor-js-289a22167/',
    github: 'https://github.com/bobrobert13',
  },
  routes: {
    home: '',
  },
} as const;

export type RouteKey = keyof typeof site.routes;
