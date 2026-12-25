import path from 'node:path';
import { readUpload } from '@/lib/db/storage';

/**
 * Serves uploaded images (admin uploads + Writerfy).
 * File names are unique per upload, so responses are cached for a year.
 */

export const runtime = 'nodejs';

const TYPES = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

export async function GET(_req, { params }) {
  const { path: parts } = await params;
  const relPath = (parts || []).map(decodeURIComponent).join('/');
  const type = TYPES[path.extname(relPath).toLowerCase()];
  const file = type ? await readUpload(relPath) : null;
  if (!file) return new Response('Not found', { status: 404 });

  return new Response(file, {
    headers: {
      'Content-Type': type,
      'Content-Length': String(file.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      // SVGs can carry scripts — never let them run in our origin.
      ...(type === 'image/svg+xml' ? { 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } : {}),
    },
  });
}
