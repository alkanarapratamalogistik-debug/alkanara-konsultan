import type { APIRoute } from 'astro';
import mediaManifest from '@/data/media-slots.json';

export const prerender = false;

export const GET: APIRoute = async ({ params, locals, url }) => {
  const slotId = String(params.slotId || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const runtimeEnv = (locals as { runtime?: { env?: Record<string, unknown> } })?.runtime?.env;
  const db = runtimeEnv?.DB as
    | {
        prepare: (sql: string) => {
          bind: (...args: unknown[]) => {
            first: <T = unknown>() => Promise<T | null>;
          };
        };
      }
    | undefined;

  if (db && slotId) {
    try {
      const row = await db
        .prepare('SELECT content_type, data_base64 FROM media_slots WHERE slot_id = ?')
        .bind(slotId)
        .first<{ content_type: string; data_base64: string }>();

      if (row?.data_base64) {
        const binStr = atob(row.data_base64);
        const bytes = new Uint8Array(binStr.length);
        for (let i = 0; i < binStr.length; i++) {
          bytes[i] = binStr.charCodeAt(i);
        }
        return new Response(bytes, {
          status: 200,
          headers: {
            'content-type': row.content_type || 'image/png',
            'cache-control': 'public, max-age=300',
          },
        });
      }
    } catch {
      // Table may not exist yet; fall through to manifest/placeholder
    }
  }

  const manifest = mediaManifest as Record<string, string>;
  const fallbackPath = manifest[slotId] || '/images/placeholder-alkanara.svg';
  return Response.redirect(new URL(fallbackPath, url.origin).toString(), 302);
};
