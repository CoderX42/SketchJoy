// ============================================
// v5 - Canvas Filter Engine (no AI, pure JS)
// ============================================

/** Luminosity grayscale */
function applyGrayscale(imageData) {
  const d = imageData.data;
  for (let i = 0; i < d.length; i += 4) {
    const g = Math.round(0.21 * d[i] + 0.72 * d[i+1] + 0.07 * d[i+2]);
    d[i] = d[i+1] = d[i+2] = g;
  }
  return imageData;
}

/** Sobel edge detection → white BG + black strokes */
function applySketch(srcCanvas, dstCanvas) {
  const ctx = srcCanvas.getContext('2d');
  const w = srcCanvas.width, h = srcCanvas.height;
  const src = ctx.getImageData(0, 0, w, h);
  const d = src.data;

  // Grayscale buffer
  const gray = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    gray[i] = Math.round(0.21 * d[i*4] + 0.72 * d[i*4+1] + 0.07 * d[i*4+2]);
  }

  // Sobel kernels
  const Gx = [-1,0,1,-2,0,2,-1,0,1];
  const Gy = [-1,-2,-1,0,0,0,1,2,1];

  dstCanvas.width = w; dstCanvas.height = h;
  const outCtx = dstCanvas.getContext('2d');

  // White background
  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, w, h);

  for (let y = 1; y < h-1; y++) {
    for (let x = 1; x < w-1; x++) {
      let gx = 0, gy = 0;
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const ki = (ky+1)*3 + (kx+1);
          gx += Gx[ki] * gray[(y+ky)*w + (x+kx)];
          gy += Gy[ki] * gray[(y+ky)*w + (x+kx)];
        }
      }
      const mag = Math.min(255, Math.sqrt(gx*gx + gy*gy));
      const v = 255 - mag; // invert: edge → dark
      outCtx.fillStyle = `rgb(${v},${v},${v})`;
      outCtx.fillRect(x, y, 1, 1);
    }
  }
}

/** Pencil: Sobel edges + cross-hatch texture + paper noise */
function applyPencil(srcCanvas, dstCanvas) {
  const ctx = srcCanvas.getContext('2d');
  const w = srcCanvas.width, h = srcCanvas.height;
  const src = ctx.getImageData(0, 0, w, h);
  const d = src.data;

  const gray = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    gray[i] = Math.round(0.21 * d[i*4] + 0.72 * d[i*4+1] + 0.07 * d[i*4+2]);
  }

  const Gx = [-1,0,1,-2,0,2,-1,0,1];
  const Gy = [-1,-2,-1,0,0,0,1,2,1];
  const edgeMap = new Uint8Array(w * h);

  for (let y = 1; y < h-1; y++) {
    for (let x = 1; x < w-1; x++) {
      let gx = 0, gy = 0;
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const ki = (ky+1)*3 + (kx+1);
          gx += Gx[ki] * gray[(y+ky)*w + (x+kx)];
          gy += Gy[ki] * gray[(y+ky)*w + (x+kx)];
        }
      }
      edgeMap[y*w + x] = Math.min(255, Math.sqrt(gx*gx + gy*gy));
    }
  }

  dstCanvas.width = w; dstCanvas.height = h;
  const outCtx = dstCanvas.getContext('2d');
  const out = outCtx.createImageData(w, h);
  const dst = out.data;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y*w + x) * 4;
      const baseGray = gray[y*w + x];
      const edge = edgeMap[y*w + x];

      // Cross-hatch pattern
      const h1 = ((x + y) % 6 < 2) ? 1 : 0;
      const h2 = ((x - y + 100) % 6 < 2 && x % 3 === 0) ? 1 : 0;

      const edgeDark = (edge / 255) * 0.75;
      const hatchDark = (h1 * 0.4 + h2 * 0.25) * (1 - baseGray / 255) * 0.8;

      let v = baseGray - Math.round((edgeDark + hatchDark) * 130);
      v = Math.max(195, Math.min(255, v)); // paper-white range

      dst[i] = dst[i+1] = dst[i+2] = v;
      dst[i+3] = 255;
    }
  }

  outCtx.putImageData(out, 0, 0);

  // Paper texture noise
  const imgData = outCtx.getImageData(0, 0, w, h);
  const nd = imgData.data;
  for (let i = 0; i < nd.length; i += 4) {
    const n = (Math.random() - 0.5) * 10;
    nd[i]   = Math.min(255, Math.max(185, nd[i]   + n));
    nd[i+1] = Math.min(255, Math.max(185, nd[i+1] + n));
    nd[i+2] = Math.min(255, Math.max(185, nd[i+2] + n));
  }
  outCtx.putImageData(imgData, 0, 0);
}

/**
 * Render image with filter onto target canvas (async)
 * @param {string} imageUrl  - base64 or HTTP URL
 * @param {string} filter     - 'original'|'grayscale'|'sketch'|'pencil'
 * @param {HTMLCanvasElement} targetCanvas
 * @returns {Promise<string>} data URL
 */
async function renderFilter(imageUrl, filter, targetCanvas) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = rej;
    img.src = imageUrl;
  });

  // Yield to browser for rendering
  await new Promise(r => requestAnimationFrame ? requestAnimationFrame(r) : setTimeout(r, 0));

  const maxSize = targetCanvas.width || 400;
  const scale = Math.min(maxSize / img.width, maxSize / img.height);
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);

  const off = document.createElement('canvas');
  off.width = w; off.height = h;
  off.getContext('2d').drawImage(img, 0, 0, w, h);

  targetCanvas.width = w;
  targetCanvas.height = h;
  const outCtx = targetCanvas.getContext('2d');

  switch (filter) {
    case 'grayscale': {
      const id = off.getContext('2d').getImageData(0, 0, w, h);
      outCtx.putImageData(applyGrayscale(id), 0, 0);
      break;
    }
    case 'sketch':
      await new Promise(r => requestAnimationFrame ? requestAnimationFrame(r) : setTimeout(r, 0));
      applySketch(off, targetCanvas);
      break;
    case 'pencil':
      await new Promise(r => requestAnimationFrame ? requestAnimationFrame(r) : setTimeout(r, 0));
      applyPencil(off, targetCanvas);
      break;
    case 'original':
    default:
      outCtx.drawImage(off, 0, 0);
  }

  return targetCanvas.toDataURL('image/png');
}

/** Render filter preview thumbnails (fills a small canvas) */
async function renderFilterPreview(imageUrl, filter) {
  const c = document.createElement('canvas');
  c.width = 104; c.height = 104;
  return renderFilter(imageUrl, filter, c);
}