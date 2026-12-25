import { promises as fs } from 'node:fs';
import path from 'node:path';
import { cloud } from './live-tables';
import { dataDir } from './store';

/**
 * Uploaded files, with the same calls the code used for Supabase Storage:
 *
 *   await db.storage.from('images').upload('blog/x.webp', bytes, { contentType, upsert })
 *   db.storage.from('images').getPublicUrl('blog/x.webp')   // → { data: { publicUrl: '/uploads/blog/x.webp' } }
 *
 * The live site keeps them in the R2 bucket bound as UPLOADS, a developer's
 * machine in .cms-data/uploads (or UPLOAD_DIR). Both are served by
 * src/app/uploads/[...path]/route.js. The bucket name is accepted for
 * compatibility; everything shares one folder.
 */
const uploadDir = () => path.resolve(process.env.UPLOAD_DIR || path.join(dataDir(), 'uploads'));

/** A stored path without "..", empty parts or a leading slash. Empty when nothing is left. */
function cleanPath(relPath) {
  return String(relPath || '')
    .replace(/\\/g, '/')
    .split('/')
    .filter((p) => p && p !== '.' && p !== '..')
    .join('/');
}

async function save(clean, bytes, { contentType, upsert }) {
  const bucket = cloud()?.env.UPLOADS;
  if (bucket) {
    if (!upsert && (await bucket.head(clean))) throw new Error('The resource already exists');
    await bucket.put(clean, bytes, { httpMetadata: { contentType } });
    return;
  }
  const full = path.join(uploadDir(), clean);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, bytes, { flag: upsert ? 'w' : 'wx' });
}

/** The bytes of an uploaded file, or null when there is none at that path. */
export async function readUpload(relPath) {
  const clean = cleanPath(relPath);
  if (!clean) return null;
  const bucket = cloud()?.env.UPLOADS;
  if (bucket) {
    const object = await bucket.get(clean);
    return object ? new Uint8Array(await object.arrayBuffer()) : null;
  }
  return fs.readFile(path.join(uploadDir(), clean)).catch(() => null);
}

const bucketApi = {
  async upload(relPath, data, opts = {}) {
    try {
      const clean = cleanPath(relPath);
      if (!clean) throw new Error('Invalid file path');
      const bytes = data instanceof Uint8Array ? data : new Uint8Array(await new Response(data).arrayBuffer());
      await save(clean, bytes, opts);
      return { data: { path: clean }, error: null };
    } catch (err) {
      const message = err?.code === 'EEXIST' ? 'The resource already exists' : err?.message || String(err);
      return { data: null, error: { message } };
    }
  },
  getPublicUrl(relPath) {
    const clean = cleanPath(relPath);
    return { data: { publicUrl: clean ? `/uploads/${clean}` : '' } };
  },
};

export const storage = { from: () => bucketApi };
