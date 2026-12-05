import type { APIRoute } from 'astro';
import { site } from '@/config';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();

  const paths = Object.values(site.routes);

  const urls = paths
    .map((route) => {
      const clean = route.replace(/^\/+|\/+$/g, '');
      const href = `${site.url}${clean ? `/${clean}/` : '/'}`;

      return `  <url>
    <loc>${escapeXml(href)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
