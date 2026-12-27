import type { APIRoute } from 'astro';
import { LOCALE_META, SUPPORTED_LOCALES, localizedPath } from '@/lib/i18n';

export const prerender = true;

const BASE_ROUTES = ['/', '/layanan/', '/direktori-sektor/', '/simulasi/', '/analisis/', '/tentang-kami/', '/konsultasi/'];

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://alkanarakonsultan.com';

  const urls = BASE_ROUTES.flatMap((route) =>
    SUPPORTED_LOCALES.map((locale) => {
      const locUrl = `${origin}${localizedPath(locale, route)}`;
      const alternates = SUPPORTED_LOCALES.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[alt].hreflang}" href="${origin}${localizedPath(alt, route)}" />`
      ).join('\n');
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${localizedPath('en', route)}" />`;

      return `  <url>\n    <loc>${locUrl}</loc>\n${alternates}\n${xDefault}\n  </url>`;
    })
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
