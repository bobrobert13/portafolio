import type { APIRoute } from 'astro';
import { site } from '@/config';

export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /
Disallow: /cdn-cgi/

Sitemap: ${site.url}/sitemap.xml
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
