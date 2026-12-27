import type { APIRoute } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!import.meta.env.DEV) {
    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: { 'content-type': 'application/json' },
    });
  }

  const formData = await request.formData();
  const slotId = String(formData.get('slotId') || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const file = formData.get('file');

  if (!slotId || !(file instanceof File)) {
    return new Response(JSON.stringify({ error: 'Invalid payload' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const extMatch = file.name.toLowerCase().match(/\.(png|jpg|jpeg|webp|svg)$/);
  const ext = extMatch ? extMatch[1] : 'png';
  const fileName = `${slotId}.${ext}`;

  const uploadsDir = path.resolve('public/images/uploads');
  await fs.mkdir(uploadsDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadsDir, fileName), buffer);

  const publicUrl = `/images/uploads/${fileName}`;
  const manifestPath = path.resolve('src/data/media-slots.json');

  let manifest: Record<string, string> = {};
  try {
    const raw = await fs.readFile(manifestPath, 'utf8');
    manifest = JSON.parse(raw);
  } catch {
    manifest = {};
  }

  manifest[slotId] = publicUrl;
  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  return new Response(JSON.stringify({ ok: true, url: publicUrl }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
};
