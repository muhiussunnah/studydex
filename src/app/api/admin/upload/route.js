import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin';
import { slugify } from '@/lib/content-helpers';
import { convertToWebp, WEBP } from '@/lib/image-convert';

/**
 * Admin image upload → src/lib/db/storage.js, served at /uploads/….
 * JPEG and PNG are stored as WebP (src/lib/image-convert.js).
 *
 * POST multipart/form-data with a `file` field.
 * Returns { url, path } where path is "blog/<timestamp>-<safe-name>.<ext>".
 */
export const dynamic = 'force-dynamic';

const BUCKET = 'images';
// Workers accept bodies up to 100 MB, so allow decent originals.
const MAX_BYTES = 8 * 1024 * 1024;

// MIME type → file extension. The extension comes from the type, not the
// file name, so "photo.php.png"-style names can't sneak through.
const ALLOWED_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
};

export async function POST(req) {
  const { db, error } = await requireAdmin();
  if (error) return error;

  const formData = await req.formData().catch(() => null);
  const file = formData?.get('file');
  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: 'Invalid file type. Use JPG, PNG, WebP, GIF, AVIF or SVG.' },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'File too large. Maximum 8 MB — compress the image (e.g. WebP) and try again.' }, { status: 400 });
  }

  const image = await convertToWebp(await file.arrayBuffer(), file.type);
  const baseName = String(file.name || '').replace(/\.[^/.]+$/, '');
  const safeName = slugify(baseName, 50) || 'image';
  const path = `blog/${Date.now()}-${safeName}.${image.converted ? WEBP.ext : ext}`;

  const { error: uploadError } = await db.storage.from(BUCKET).upload(path, new Uint8Array(image.buffer), {
    contentType: image.contentType,
    cacheControl: '31536000',
    upsert: false,
  });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const { data } = db.storage.from(BUCKET).getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl, path });
}
