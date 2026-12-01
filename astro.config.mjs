// @ts-check
import { defineConfig, envField } from 'astro/config';
import vue from '@astrojs/vue';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';

// Astro evaluates this file before loading .env into import.meta.env, so read it
// the Vite way. Runtime code imports the same value from `astro:env/client`.
const mode = process.env.NODE_ENV ?? 'development';
const { PUBLIC_SITE_URL } = loadEnv(mode, process.cwd(), '');
const isBuild = process.argv.includes('build');

if (isBuild && !PUBLIC_SITE_URL) {
  throw new Error(
    'PUBLIC_SITE_URL is required for production builds: canonical, hreflang and sitemap depend on it.',
  );
}

if (isBuild && PUBLIC_SITE_URL) {
  let parsedSiteUrl;
  try {
    parsedSiteUrl = new URL(PUBLIC_SITE_URL);
  } catch {
    throw new Error('PUBLIC_SITE_URL must be an absolute URL.');
  }
  if (parsedSiteUrl.protocol !== 'https:') {
    throw new Error('PUBLIC_SITE_URL must use https:// in production builds.');
  }
  if (parsedSiteUrl.hostname.startsWith('www.')) {
    throw new Error('PUBLIC_SITE_URL must use the apex host, without www.');
  }
  if (parsedSiteUrl.pathname !== '/') {
    throw new Error('PUBLIC_SITE_URL must be the site origin, without a path.');
  }
}

export default defineConfig({
  // Fully static output: every route is prerendered at build time.
  output: 'static',

  site: PUBLIC_SITE_URL || 'http://localhost:4321',
  integrations: [vue()],

  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      // Spanish lives at `/` and English at `/en/`. `/es/` is a 301 alias
      // owned by the host (`_redirects`/`vercel.json`), with a meta-refresh
      // fallback in `src/pages/es/index.astro`.
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },

  env: {
    schema: {
      PUBLIC_SITE_URL: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_SITE_NAME: envField.string({
        context: 'client',
        access: 'public',
        default: 'Trebor',
      }),
      PUBLIC_CONTACT_EMAIL: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});