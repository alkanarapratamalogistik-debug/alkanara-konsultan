import type { APIRoute } from 'astro';

export const prerender = false;

const MIME_MAP: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  svg: 'image/svg+xml',
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const formData = await request.formData();
    const slotId = String(formData.get('slotId') || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const password = String(formData.get('password') || '');
    const file = formData.get('file');

    const runtimeEnv = (locals as { runtime?: { env?: Record<string, unknown> } })?.runtime?.env;
    const expectedPassword = String(runtimeEnv?.ADMIN_IMAGE_PASSWORD || 'admin1234');

    if (password !== expectedPassword) {
      return new Response(JSON.stringify({ error: 'Password admin salah.' }), {
        status: 401,
        headers: { 'content-type': 'application/json' },
      });
    }

    if (!slotId || !(file instanceof File)) {
      return new Response(JSON.stringify({ error: 'Slot atau file gambar tidak valid.' }), {
        status: 400,
        headers: { 'content-type': 'application/json' },
      });
    }

    if (file.size > 5 * 1024 * 1024) {
      return new Response(JSON.stringify({ error: 'Ukuran file maksimal 5 MB.' }), {
        status: 400,
        headers: { 'content-type': 'application/json' },
      });
    }

    const extMatch = file.name.toLowerCase().match(/\.(png|jpg|jpeg|webp|svg)$/);
    const ext = extMatch ? extMatch[1] : 'png';
    const contentType = MIME_MAP[ext] || 'image/png';
    const bytes = new Uint8Array(await file.arrayBuffer());

    // 1. Local development persistence to disk + manifest
    if (import.meta.env.DEV) {
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      const fileName = `${slotId}.${ext}`;
      const uploadsDir = path.resolve('public/images/uploads');
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(path.join(uploadsDir, fileName), bytes);

      const publicUrl = `/images/uploads/${fileName}`;
      const manifestPath = path.resolve('src/data/media-slots.json');
      let manifest: Record<string, string> = {};
      try {
        manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
      } catch {
        manifest = {};
      }
      manifest[slotId] = publicUrl;
      await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

      return new Response(JSON.stringify({ ok: true, url: `${publicUrl}?v=${Date.now()}`, storage: 'local' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }

    // 2. Production persistence to Cloudflare D1
    const db = runtimeEnv?.DB as
      | {
          prepare: (sql: string) => {
            bind: (...args: unknown[]) => { run: () => Promise<unknown> };
            run: () => Promise<unknown>;
          };
        }
      | undefined;

    if (db) {
      let binary = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
      }
      const base64 = btoa(binary);

      await db
        .prepare(
          'CREATE TABLE IF NOT EXISTS media_slots (slot_id TEXT PRIMARY KEY, content_type TEXT NOT NULL, data_base64 TEXT NOT NULL, updated_at TEXT NOT NULL)'
        )
        .run();

      await db
        .prepare(
          'INSERT OR REPLACE INTO media_slots (slot_id, content_type, data_base64, updated_at) VALUES (?, ?, ?, ?)'
        )
        .bind(slotId, contentType, base64, new Date().toISOString())
        .run();

      return new Response(
        JSON.stringify({ ok: true, url: `/api/media/${slotId}?v=${Date.now()}`, storage: 'd1' }),
        { status: 200, headers: { 'content-type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        error: 'Cloudflare D1 binding (DB) belum terhubung di proyek Cloudflare Pages.',
      }),
      { status: 503, headers: { 'content-type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Server error' }),
      { status: 500, headers: { 'content-type': 'application/json' } }
    );
  }
};
