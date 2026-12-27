#!/usr/bin/env node
/**
 * Gelombang P3 — Pre-Publish CTR, SERP Hygiene & GEO Live Audit Gate (Dok. 009 & 017)
 * Usage: node scripts/qa-geo-audit.mjs [baseUrl]
 */
const BASE = (process.argv[2] || 'https://alkanaralogistik.com').replace(/\/$/, '');

const ROUTES_TO_CHECK = [
  '/',
  '/layanan/',
  '/layanan/sea-freight-china-indonesia/',
  '/layanan/air-freight/',
  '/layanan/trucking-distribusi-darat/',
  '/layanan/project-cargo-oog/',
  '/layanan/ppjk-izin-pi-lartas/',
  '/layanan/pma-factory-setup/',
  '/alcop/',
  '/kepatuhan/',
  '/kepatuhan/fasilitas-kepabeanan/',
  '/kepatuhan/ekspor-mineral-imsbc/',
  '/fakta-perusahaan/',
  '/koridor/',
  '/koridor/china-tanjung-priok/',
  '/koridor/ekspor-eropa/',
  '/koridor/kawasan-industri-bck/',
  '/koridor/smelter-indonesia-timur/',
  '/masalah/cegah-demurrage-jalur-merah-priok/',
  '/masalah/solusi-krisis-pelabuhan/',
  '/studi-kasus/',
  '/regulasi/pmk-81-2026/',
  '/tender-logistik/',
  '/sumber-daya/',
  '/berita-logistik/',
  '/incoterms-2020/',
  '/hs-code/',
  '/hs-code/69/',
  '/hs-code/85/',
  '/alat/simulator-port-charges/',
  '/alat/pembanding-rute-cdp/',
  '/alat/kalkulator-keberatan-notul/',
  '/alat/cek-imdg-vgm/',
  '/kamus/',
  '/kamus/incoterms-2020/',
  '/checklist/',
  '/checklist/chk-01/',
  '/industri/',
  '/industri/pertahanan-dirgantara/',
  '/industri/pertambangan-smelter/',
  '/industri/teknologi-telematika/',
  '/industri/tekstil-garmen/',
  '/en/industries/mining-smelter/',
  '/zh/industries/mining-smelter/',
  '/referensi/digital-trade-lc/',
  '/referensi/third-party-invoicing/',
  '/perusahaan/riset-kolaborasi/',
  '/en/',
  '/en/services/',
  '/en/global-partners/',
  '/zh/',
  '/zh/services/',
  '/zh/global-partners/',
];

const BLOCKLIST = [/Permendag\s+8\/2024/i, /Dampak ke Pengirim RI \(Analisis Alkanara\):\s*\./i, /extensive product range/i];

async function run() {
  let failures = 0;
  for (const path of ROUTES_TO_CHECK) {
    const url = `${BASE}${path}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'Googlebot/2.1' } });
    const html = await res.text();
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const title = titleMatch ? titleMatch[1].replace(/&amp;/g, '&') : '';
    const desc = descMatch ? descMatch[1].replace(/&amp;/g, '&') : '';

    const isZh = path.startsWith('/zh/');
    const maxTitle = isZh ? 35 : 62;
    const issues = [];
    if (res.status !== 200) issues.push(`HTTP ${res.status}`);
    if (!title || title.length > maxTitle) issues.push(`Title len=${title.length} (${title})`);
    if (!desc || desc.length < 55) issues.push(`Desc len=${desc.length}`);
    for (const rx of BLOCKLIST) {
      if (rx.test(html)) issues.push(`Blocklist match: ${rx}`);
    }
    if (issues.length) {
      failures++;
      console.log(`FAIL ${path} -> ${issues.join(' | ')}`);
    } else {
      console.log(`PASS ${path} (HTTP ${res.status}, title=${title.length}, desc=${desc.length})`);
    }
  }
  console.log(`\nTotal checked: ${ROUTES_TO_CHECK.length}, Failures: ${failures}`);
  process.exit(failures > 0 ? 1 : 0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
