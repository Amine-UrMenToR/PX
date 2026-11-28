// Shrinks a camera photo before it is sent: corrects orientation, turns HEIC/PNG into JPEG,
// and keeps the canvas well under the iPhone's 16.7-megapixel limit.

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('decode'));
    img.src = url;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), type, quality);
  });
}

/** Target size that fits `maxEdge` on the long side without upscaling. */
export function fitSize(w, h, maxEdge) {
  const scale = Math.min(1, maxEdge / Math.max(w, h));
  return { width: Math.max(1, Math.round(w * scale)), height: Math.max(1, Math.round(h * scale)) };
}

/**
 * Returns {blob, width, height} — a JPEG no larger than `maxEdge` on its long side.
 * Falls back to the original file when the browser can't decode it but it is already
 * a type the AI accepts.
 */
export async function prepareImage(file, { maxEdge = 2048, quality = 0.86 } = {}) {
  const url = URL.createObjectURL(file);
  let source = null, w = 0, h = 0;
  try {
    try {
      const img = await loadImage(url);
      source = img; w = img.naturalWidth; h = img.naturalHeight;
    } catch {
      if (typeof createImageBitmap === 'function') {
        const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
        source = bmp; w = bmp.width; h = bmp.height;
      }
    }
    if (!source || !w || !h) throw new Error('decode');
    const { width, height } = fitSize(w, h, maxEdge);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';                    // transparent PNGs would turn black in JPEG
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, width, height);
    const blob = await canvasToBlob(canvas, 'image/jpeg', quality);
    canvas.width = 0;                              // release the bitmap memory right away (iOS)
    canvas.height = 0;
    if (source.close) source.close();
    return { blob, width, height };
  } catch (err) {
    if (/^image\/(jpeg|png|webp|gif)$/.test(file.type) && file.size < 15 * 1024 * 1024) {
      return { blob: file, width: 0, height: 0 };
    }
    throw err;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Base64 of a Blob, without the data: prefix. */
export function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const s = String(reader.result || '');
      resolve(s.slice(s.indexOf(',') + 1));
    };
    reader.onerror = () => reject(reader.error || new Error('read'));
    reader.readAsDataURL(blob);
  });
}
