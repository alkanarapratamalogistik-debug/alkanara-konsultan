import fs from 'node:fs';
import path from 'node:path';

const chunksDir = path.resolve('dist/_worker.js/chunks/astro');
if (!fs.existsSync(chunksDir)) process.exit(0);

for (const file of fs.readdirSync(chunksDir)) {
  if (!file.endsWith('.mjs')) continue;
  const fullPath = path.join(chunksDir, file);
  const src = fs.readFileSync(fullPath, 'utf8');
  if (src.includes('if (isNode && !isDeno)')) {
    const patched = src.replace(/if\s*\(\s*isNode\s*&&\s*!isDeno\s*\)/g, 'if (false)');
    fs.writeFileSync(fullPath, patched);
    console.log('[fix-cf-streaming] Forced ReadableStream SSR in', file);
  }
}
