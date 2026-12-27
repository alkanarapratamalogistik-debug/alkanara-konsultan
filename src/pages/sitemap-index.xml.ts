import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://alkanarakonsultan.com';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${origin}/sitemap-pages.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${origin}/sitemap-layanan.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${origin}/sitemap-simulasi.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${origin}/sitemap-analisis.xml</loc>
  </sitemap>
</sitemapindex>
`;
  return new Response(xml, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
