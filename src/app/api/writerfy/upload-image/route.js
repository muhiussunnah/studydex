import { NextResponse } from 'next/server';
import { checkWriterfyAuth } from '@/lib/writerfy-auth';
import { storage } from '@/lib/db/storage';
import { absoluteUrl } from '@/lib/site';
import { convertToWebp, withWebpExtension } from '@/lib/image-convert';

/**
 * POST /api/writerfy/upload-image — multipart upload of one image (Writerfy
 * sends ~100–300 KB WebP) plus attribution (alt, license, creator,
 * sourcePage). Returns { url, path } for Writerfy to put in the Markdown.
 * JPEG and PNG are stored as WebP (src/lib/image-convert.js); the returned
 * URL then ends in .webp.
 *
 * Storage: the server's disk (UPLOAD_DIR, served at /uploads/…). The returned
 * URL is absolute so Writerify can also show the image in its own UI.
 * GET → health check.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

function safeFileName(name) {
  return (
    (name || 'upload.webp')
      .replace(/[\\/]/g, '-')
      .replace(/[^\w.-]/g, '-')
      .replace(/-+/g, '-')
      .slice(-120) || 'upload.webp'
  );
}

export async function POST(req) {
  if (!checkWriterfyAuth(req)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  let form;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: 'invalid multipart body' }, { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'file field missing or not a file' }, { status: 400 });
  }
  if (file.size === 0) return NextResponse.json({ error: 'empty file' }, { status: 400 });
  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: `file too large (${file.size} bytes, max ${MAX_UPLOAD_BYTES})` },
      { status: 413 }
    );
  }
  if (file.type && !file.type.startsWith('image/')) {
    return NextResponse.json({ error: 'only image uploads are accepted' }, { status: 415 });
  }

  const image = await convertToWebp(await file.arrayBuffer(), file.type || 'image/webp');
  const contentType = image.contentType;
  const name = image.converted ? withWebpExtension(safeFileName(file.name)) : safeFileName(file.name);
  const now = new Date();
  const pathname = `writerfy/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${name}`;

  // Provenance log: keeps license/creator on record even if the caption is edited later.
  console.log('[writerfy] image upload', {
    pathname,
    size: file.size,
    storedSize: image.buffer.length,
    alt: String(form.get('alt') ?? ''),
    license: String(form.get('license') ?? ''),
    creator: String(form.get('creator') ?? ''),
    sourcePage: String(form.get('sourcePage') ?? ''),
  });

  try {
    const { error } = await storage
      .from('images')
      .upload(pathname, new Uint8Array(image.buffer), {
        contentType,
        cacheControl: '31536000',
        upsert: true,
      });
    if (error) throw error;
    const { data } = storage.from('images').getPublicUrl(pathname);
    return NextResponse.json({ url: absoluteUrl(data.publicUrl), path: pathname });
  } catch (err) {
    return NextResponse.json({ error: 'image upload failed', detail: err?.message || String(err) }, { status: 500 });
  }
}

export async function GET(req) {
  if (!checkWriterfyAuth(req)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    service: 'writerfy-upload-image',
    version: 1,
    storage: 'disk',
  });
}
