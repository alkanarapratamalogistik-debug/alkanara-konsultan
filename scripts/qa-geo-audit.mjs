#!/usr/bin/env node
/**
 * Alkanara Konsultan — Pre-Publish SEO, RTL & GEO Live Audit Gate
 * Usage: node scripts/qa-geo-audit.mjs [baseUrl]
 */
const BASE = (process.argv[2] || 'https://alkanarakonsultan.com').replace(/\/$/, '');

const ROUTES_TO_CHECK = [
  '/id/',
  '/en/',
  '/zh/',
  '/ar/',
  '/ja/',
  '/ko/',
  '/vi/',
  '/es/',
  '/pt/',
  '/id/layanan/',
  '/id/layanan/ekspor-impor-lartas/',
  '/id/layanan/pendirian-pt-pma-modal/',
  '/id/direktori-sektor/',
  '/id/simulasi/',
  '/id/simulasi/impor-lartas-dan-bmtb/',
  '/id/analisis/',
  '/id/analisis/bedah-tuntas-pp-28-2025-dan-transisi-kbli-2025/',
  '/id/analisis/bedah-tuntas-izin-impor-api-pi-insw/',
  '/id/analisis/playbook-mendirikan-pabrik-manufaktur-pt-pma/',
  '/id/tentang-kami/',
  '/id/konsultasi/',
];

const BLOCKLIST = [/Ubah Gambar/i, /notebook\.google\.com/i];

async function run() {
  let failures = 0;
  for (const route of ROUTES_TO_CHECK) {
    const url = `${BASE}${route}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'Googlebot/2.1' } });
    const html = await res.text();
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);

    const title = titleMatch ? titleMatch[1].trim() : '';
    const desc = descMatch ? descMatch[1].trim() : '';
    const issues = [];

    if (res.status !== 200) issues.push(`HTTP ${res.status}`);
    if (!title) issues.push('Missing <title>');
    if (!desc || desc.length < 50) issues.push(`Desc len=${desc.length}`);
    if (!canonicalMatch) issues.push('Missing canonical');

    if (route === '/ar/' || route.startsWith('/ar/')) {
      if (!/<html[^>]*dir="rtl"/i.test(html)) issues.push('Missing dir="rtl" on /ar/');
    } else {
      if (!/<html[^>]*dir="ltr"/i.test(html)) issues.push('Missing dir="ltr" on non-/ar/');
    }

    for (const rx of BLOCKLIST) {
      if (rx.test(html)) issues.push(`Blocklist match: ${rx}`);
    }

    if (issues.length) {
      failures++;
      console.log(`FAIL ${route} -> ${issues.join(' | ')}`);
    } else {
      console.log(`PASS ${route} (HTTP ${res.status}, title=${title.length}, desc=${desc.length})`);
    }
  }

  console.log(`\nTotal checked: ${ROUTES_TO_CHECK.length}, Failures: ${failures}`);
  process.exit(failures > 0 ? 1 : 0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
