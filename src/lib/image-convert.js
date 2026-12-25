import { cloud } from '@/lib/db/live-tables';

/**
 * Uploaded images → WebP, server-side (admin upload + Writerfy upload).
 *
 * - JPEG: lossy WebP (quality 82), turned upright first, at most 2000 px wide.
 * - PNG: lossless WebP for graphics, screenshots and transparent images
 *   (text stays sharp), lossy WebP for photos saved as PNG.
 * - GIF (may be animated), SVG, WebP and AVIF are stored as they are.
 * Metadata (camera, GPS location) is dropped. If the WebP would not be
 * smaller and no resize was needed, the original is kept. Server-only.
 *
 * sharp is a native module, so it only runs on a developer's machine. The live
 * site uses the Cloudflare Images binding, which always writes lossy WebP.
 */

const MAX_WIDTH = 2000;
const PHOTO_QUALITY = 82;
// PNG: lossless wins unless it is this much larger than lossy (= a photo).
const LOSSLESS_MAX_RATIO = 1.5;

const CONVERTIBLE = new Set(['image/jpeg', 'image/jpg', 'image/pjpeg', 'image/png']);

export const WEBP = { contentType: 'image/webp', ext: 'webp' };

/** "photo.jpg" → "photo.webp" (paths and file names). */
export function withWebpExtension(name) {
  return /\.[a-z0-9]+$/i.test(name) ? name.replace(/\.[a-z0-9]+$/i, '.webp') : `${name}.webp`;
}

/**
 * `input`: Buffer / Uint8Array, `contentType`: the upload's MIME type.
 * Returns { buffer, contentType, converted }; `converted` = it is new WebP.
 */
export async function convertToWebp(input, contentType) {
  const original = Buffer.from(input);
  const type = (contentType || '').toLowerCase();
  if (!CONVERTIBLE.has(type)) return { buffer: original, contentType, converted: false };

  const images = cloud()?.env.IMAGES;
  if (images) return convertOnCloudflare(images, original, contentType);

  try {
    // Loaded by name at run time, so the bundlers leave this native module alone.
    const name = 'sharp';
    const { default: sharp } = await import(/* webpackIgnore: true */ name);
    // .rotate() applies the EXIF orientation before the metadata is dropped.
    const base = () =>
      sharp(original, { failOn: 'error' })
        .rotate()
        .resize({ width: MAX_WIDTH, withoutEnlargement: true });
    const { width = 0 } = await sharp(original).metadata();
    const resized = width > MAX_WIDTH;

    let webp;
    if (type === 'image/png') {
      const [lossless, lossy] = await Promise.all([
        base().webp({ lossless: true, effort: 5 }).toBuffer(),
        base().webp({ quality: PHOTO_QUALITY, alphaQuality: 100, effort: 5 }).toBuffer(),
      ]);
      webp = lossless.length <= lossy.length * LOSSLESS_MAX_RATIO ? lossless : lossy;
    } else {
      webp = await base().webp({ quality: PHOTO_QUALITY, effort: 5 }).toBuffer();
    }

    if (webp.length >= original.length && !resized) {
      return { buffer: original, contentType, converted: false };
    }
    return { buffer: webp, contentType: WEBP.contentType, converted: true };
  } catch (err) {
    // An image sharp cannot read is stored unchanged, as before.
    console.warn('[image-convert] kept original:', err?.message || err);
    return { buffer: original, contentType, converted: false };
  }
}

async function convertOnCloudflare(images, original, contentType) {
  try {
    const result = await images
      .input(new Blob([original]).stream())
      .transform({ width: MAX_WIDTH, fit: 'scale-down' })
      .output({ format: 'image/webp', quality: PHOTO_QUALITY });
    const webp = Buffer.from(await result.response().arrayBuffer());
    if (webp.length && webp.length < original.length) return { buffer: webp, contentType: WEBP.contentType, converted: true };
  } catch (err) {
    console.warn('[image-convert] kept original:', err?.message || err);
  }
  return { buffer: original, contentType, converted: false };
}
