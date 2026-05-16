// ========== Filter Engine (Canvas-based, no AI needed) ==========

/**
 * Apply grayscale filter using luminosity method
 * @param {ImageData} imageData
 * @returns {ImageData}
 */
function applyGrayscale(imageData) {
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // Luminosity weights (human eye sensitivity)
    const gray = Math.round(0.21 * r + 0.72 * g + 0.07 * b);
    data[i] = data[i + 1] = data[i + 2] = gray;
  }
  return imageData;
}

/**
 * Apply sketch/edge-detection filter using Sobel operator
 * @param {HTMLCanvasElement} sourceCanvas
 * @param {HTMLCanvasElement} targetCanvas
 */
function applySketch(sourceCanvas, targetCanvas) {
  const ctx = sourceCanvas.getContext('2d');
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;

  targetCanvas.width = w;
  targetCanvas.height = h;
  const outCtx = targetCanvas.getContext('2d');
  const imageData = ctx.getImageData(0, 0, w, h);
  const src = imageData.data;

  // Grayscale buffer
  const gray = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const idx = i * 4;
    gray[i] = Math.round(0.21 * src[idx] + 0.72 * src[idx + 1] + 0.07 * src[idx + 2]);
  }

  // Sobel kernels
  const Gx = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
  const Gy = [-1, -2, -1, 0, 0, 0, 1, 2, 1];

  const out = outCtx.createImageData(w, h);
  const dst = out.data;

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      let gx = 0, gy = 0;
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const ki = (ky + 1) * 3 + (kx + 1);
          const pixel = gray[(y + ky) * w + (x + kx)];
          gx += Gx[ki] * pixel;
          gy += Gy[ki] * pixel;
        }
      }
      const mag = Math.min(255, Math.sqrt(gx * gx + gy * gy));
      const idx = (y * w + x) * 4;
      // Invert: edges become dark on white background (pencil sketch look)
      const v = 255 - mag;
      dst[idx] = dst[idx + 1] = dst[idx + 2] = v;
      dst[idx + 3] = 255;
    }
  }

  // Draw white base
  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, w, h);
  outCtx.putImageData(out, 0, 0);
}

/**
 * Apply pencil sketch filter: Sobel edges blended with slightly textured grayscale
 * @param {HTMLCanvasElement} sourceCanvas
 * @param {HTMLCanvasElement} targetCanvas
 */
function applyPencil(sourceCanvas, targetCanvas) {
  const ctx = sourceCanvas.getContext('2d');
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;

  targetCanvas.width = w;
  targetCanvas.height = h;
  const outCtx = targetCanvas.getContext('2d');

  // First get grayscale
  const imageData = ctx.getImageData(0, 0, w, h);
  const src = imageData.data;

  // Build grayscale
  const gray = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const idx = i * 4;
    gray[i] = Math.round(0.21 * src[idx] + 0.72 * src[idx + 1] + 0.07 * src[idx + 2]);
  }

  // Sobel for edges
  const Gx = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
  const Gy = [-1, -2, -1, 0, 0, 0, 1, 2, 1];

  const edgeMap = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      let gx = 0, gy = 0;
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const ki = (ky + 1) * 3 + (kx + 1);
          const pixel = gray[(y + ky) * w + (x + kx)];
          gx += Gx[ki] * pixel;
          gy += Gy[ki] * pixel;
        }
      }
      edgeMap[y * w + x] = Math.min(255, Math.sqrt(gx * gx + gy * gy));
    }
  }

  // Render with hatching texture
  const out = outCtx.createImageData(w, h);
  const dst = out.data;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const baseGray = gray[y * w + x];
      const edge = edgeMap[y * w + x];

      // Cross-hatch: diagonal lines every 3px
      const hatch1 = ((x + y) % 6 < 2) ? 1 : 0;
      const hatch2 = ((x - y) % 6 < 2 && x % 3 === 0) ? 1 : 0;
      const hatchIntensity = (hatch1 * 0.5 + hatch2 * 0.3);

      // Combine: darker where edge exists, hatching in mid-tones
      const edgeFactor = edge / 255;
      const darken = baseGray < 180 ? (1 - baseGray / 255) * 0.6 : 0;
      const edgeDarken = edgeFactor * 0.8;
      const hatchDarken = hatchIntensity * (1 - baseGray / 255) * 0.4;

      let value = baseGray - Math.round((edgeDarken + darken + hatchDarken) * 120);
      value = Math.max(200, Math.min(255, value)); // Keep light (paper-like)

      dst[idx] = dst[idx + 1] = dst[idx + 2] = value;
      dst[idx + 3] = 255;
    }
  }

  // Paper texture: subtle noise
  for (let i = 0; i < dst.length; i += 4) {
    const noise = (Math.random() - 0.5) * 8;
    dst[i] = Math.min(255, Math.max(180, dst[i] + noise));
    dst[i + 1] = Math.min(255, Math.max(180, dst[i + 1] + noise));
    dst[i + 2] = Math.min(255, Math.max(180, dst[i + 2] + noise));
  }

  outCtx.putImageData(out, 0, 0);
}

/**
 * Apply grayscale directly on canvas context
 * @param {HTMLCanvasElement} canvas
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 */
function applyGrayscaleToCanvas(canvas, ctx, w, h) {
  const imageData = ctx.getImageData(0, 0, w, h);
  const newData = applyGrayscale(imageData);
  ctx.putImageData(newData, 0, 0);
}

/**
 * Render current image with selected filter (async, yields to browser)
 * @param {string} imageUrl - base64 or url
 * @param {string} filter - 'original' | 'grayscale' | 'sketch' | 'pencil'
 * @param {HTMLCanvasElement} targetCanvas
 * @returns {Promise<string>} base64 data URL of rendered canvas
 */
async function renderFilter(imageUrl, filter, targetCanvas) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = imageUrl;
  });

  // Yield to browser so overlay rendering happens first
  await new Promise(r => requestAnimationFrame ? requestAnimationFrame(r) : setTimeout(r, 0));

  const size = Math.min(targetCanvas.width || 300, targetCanvas.height || 300);
  const scale = Math.min(size / img.width, size / img.height);
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);

  const offCanvas = document.createElement('canvas');
  offCanvas.width = w;
  offCanvas.height = h;
  const offCtx = offCanvas.getContext('2d');
  offCtx.drawImage(img, 0, 0, w, h);

  targetCanvas.width = w;
  targetCanvas.height = h;
  const outCtx = targetCanvas.getContext('2d');

  switch (filter) {
    case 'grayscale': {
      const id = offCtx.getImageData(0, 0, w, h);
      const out = applyGrayscale(id);
      outCtx.putImageData(out, 0, 0);
      break;
    }
    case 'sketch':
      await new Promise(r => requestAnimationFrame ? requestAnimationFrame(r) : setTimeout(r, 0));
      applySketch(offCanvas, targetCanvas);
      break;
    case 'pencil':
      await new Promise(r => requestAnimationFrame ? requestAnimationFrame(r) : setTimeout(r, 0));
      applyPencil(offCanvas, targetCanvas);
      break;
    case 'original':
    default:
      outCtx.drawImage(offCanvas, 0, 0);
      break;
  }

  return targetCanvas.toDataURL('image/png');
}

// ========== Router ==========
let currentRoute = 'home';
const ROUTE_BACK_MAP = {
  'create': 'home',
  'gallery-detail': 'gallery',
  'publish': 'create',
  'recharge': 'mine',
  'result': 'create',
  'vip': 'mine',
  'vip-center': 'mine',
  'invite': 'mine',
  'help': 'mine',
};

// ========== Page Switching ==========
const HIDE_TABBAR_PAGES = ['create', 'gallery-detail', 'publish', 'recharge', 'result', 'vip', 'vip-center', 'invite', 'help'];

function switchTab(tab, skipAnimation = false) {
  const tabBar = document.getElementById('bottom-tabbar');
  if (HIDE_TABBAR_PAGES.includes(tab)) {
    tabBar?.classList.add('hidden');
  } else {
    tabBar?.classList.remove('hidden');
    updateTabBar(tab);
  }

  const pages = document.querySelectorAll('.page');
  const currentPage = document.querySelector('.page.active');
  const nextPage = document.getElementById('page-' + tab);
  if (!nextPage) return;

  currentRoute = tab;

  if (tab === 'gallery') renderGallery();
  if (tab === 'history') renderHistory();
  if (tab === 'create') {
    renderBrandBar();
    renderFilterPreviews();
  }
  if (tab === 'recharge') renderRechargeDefault();

  if (skipAnimation || !currentPage) {
    pages.forEach(p => p.classList.remove('active'));
    nextPage.classList.remove('hidden');
    nextPage.classList.add('active');
    window.scrollTo(0, 0);
    return;
  }

  currentPage.classList.add('slide-out-left');
  currentPage.classList.remove('active');

  setTimeout(() => {
    currentPage.classList.add('hidden');
    currentPage.classList.remove('slide-out-left');
    pages.forEach(p => p.classList.add('hidden'));
    nextPage.classList.remove('hidden');
    void nextPage.offsetWidth;
    nextPage.classList.add('active');
    window.scrollTo(0, 0);
  }, 200);
}

function updateTabBar(tab) {
  const navs = document.querySelectorAll('#bottom-tabbar .tab-item');
  const tabs = ['home', 'gallery', 'history', 'mine'];
  navs.forEach((nav, i) => {
    nav.classList.remove('active', 'text-primary');
    nav.classList.add('text-on-surface-variant');
    if (tabs[i] === tab) {
      nav.classList.add('active', 'text-primary');
      nav.classList.remove('text-on-surface-variant');
    }
  });
}

// ========== Toast ==========
function showToast(msg, duration = 2000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  if (toast._timer) clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ========== Loading ==========
let loadingInterval = null;

function showLoading(text = '处理中...') {
  const loading = document.getElementById('loading');
  document.getElementById('loading-text').textContent = text;
  loading.classList.remove('hidden');
  const steps = document.querySelectorAll('.loading-step');
  let stepIdx = 0;
  steps.forEach((s, i) => s.classList.toggle('active', i === 0));
  if (loadingInterval) clearInterval(loadingInterval);
  loadingInterval = setInterval(() => {
    stepIdx = (stepIdx + 1) % steps.length;
    steps.forEach((s, i) => s.classList.toggle('active', i <= stepIdx));
  }, 600);
}

function hideLoading() {
  const loading = document.getElementById('loading');
  loading.classList.add('hidden');
  if (loadingInterval) { clearInterval(loadingInterval); loadingInterval = null; }
}

// ========== Brand Bar ==========
function renderBrandBar() {
  const container = document.getElementById('brand-bar');
  if (!container) return;
  container.innerHTML = Object.entries(BRAND_INFO).map(([key, info]) => `
    <button class="brand-chip ${selectedBrand === key ? 'active' : ''}" onclick="selectBrand('${key}')" aria-label="选择${info.name}">
      <span>${info.emoji}</span>
      <span>${info.name}</span>
    </button>
  `).join('');
}

function selectBrand(brand) {
  selectedBrand = brand;
  showToast(`已选择: ${BRAND_INFO[brand]?.name}`);
  renderBrandBar();
}

// ========== Filter Preview Thumbnails ==========
function renderFilterPreviews() {
  const container = document.getElementById('filter-previews');
  if (!container || !currentImage) return;

  container.innerHTML = FILTER_KEYS.map(key => {
    const info = FILTERS[key];
    return `
      <div class="filter-card ${selectedModel === key ? 'selected' : ''}"
           data-filter="${key}"
           onclick="selectFilter('${key}', this)"
           role="button"
           aria-label="${info.name}：${info.desc}">
        <div class="filter-preview">
          <canvas id="preview-canvas-${key}"></canvas>
        </div>
        <span class="filter-name">${info.icon} ${info.name}</span>
        <span class="filter-desc">${info.desc}</span>
      </div>
    `;
  }).join('');

  // Generate mini previews from current image (parallel, async)
  FILTER_KEYS.forEach(key => {
    const previewCanvas = document.getElementById('preview-canvas-' + key);
    if (previewCanvas) {
      renderFilter(currentImage, key, previewCanvas).catch(() => {});
    }
  });
}

// ========== Filter Selection ==========
function selectFilter(key, el) {
  document.querySelectorAll('.filter-card').forEach(c => c.classList.remove('selected'));
  el?.classList.add('selected');
  selectedModel = key;

  // Re-render main canvas with new filter
  if (currentImage) {
    const mainCanvas = document.getElementById('cup-canvas');
    showProcessingOverlay();
    setTimeout(async () => {
      await renderFilter(currentImage, key, mainCanvas);
      hideProcessingOverlay();
    }, 50);
  }
}

function showProcessingOverlay() {
  const overlay = document.getElementById('processing-overlay');
  if (overlay) overlay.classList.remove('hidden');
}
function hideProcessingOverlay() {
  const overlay = document.getElementById('processing-overlay');
  if (overlay) overlay.classList.add('hidden');
}

// ========== Image Upload ==========
function handleImageUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) {
    showToast('图片大小不能超过 20MB');
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target && e.target.result;
    if (!dataUrl) { showToast('图片读取失败'); return; }
    currentImage = dataUrl;
    initCanvas(dataUrl).catch(err => {
      console.error('initCanvas error:', err);
      showToast('图片处理失败，请重试');
    });
  };
  reader.onerror = () => showToast('图片读取失败');
  reader.readAsDataURL(file);
}

// ========== Canvas ==========
async function initCanvas(imageUrl) {
  const placeholder = document.getElementById('upload-placeholder');
  const canvasEl = document.getElementById('cup-canvas');
  const container = document.getElementById('canvas-container');

  placeholder?.classList.add('hidden');
  canvasEl?.classList.remove('hidden');

  // Wait for container to have dimensions
  await new Promise(r => requestAnimationFrame ? requestAnimationFrame(r) : setTimeout(r, 16));
  const containerWidth = container?.clientWidth || 360;
  const size = Math.min(containerWidth - 32, 400);

  if (!canvas) {
    canvas = new fabric.Canvas('cup-canvas', {
      width: size,
      height: size,
      backgroundColor: '#ffffff',
      selection: true,
    });
  } else {
    canvas.setWidth(size);
    canvas.setHeight(size);
    canvas.clear();
    canvas.backgroundColor = '#ffffff';
  }

  const offscreen = document.createElement('canvas');
  offscreen.width = size;
  offscreen.height = size;
  offscreen.getContext('2d'); // ensure context exists

  try {
    const filteredDataUrl = await renderFilter(imageUrl, selectedModel, offscreen);
    fabric.Image.fromURL(filteredDataUrl, (img) => {
      if (!img || !canvas) return;
      const scale = Math.min((size - 40) / (img.width || 1), (size - 40) / (img.height || 1));
      img.set({
        scaleX: scale,
        scaleY: scale,
        left: (size - (img.width || 100) * scale) / 2,
        top: (size - (img.height || 100) * scale) / 2,
        selectable: true,
        hasControls: true,
        cornerColor: '#4A90E2',
        cornerStrokeColor: '#fff',
        cornerSize: 8,
        transparentCorners: false,
      });
      canvas.add(img);
      canvas.renderAll();
    }, { crossOrigin: 'anonymous' });

    // Also render filter previews
    renderFilterPreviews();
  } catch (err) {
    console.error('Filter render error:', err);
    showToast('滤镜处理失败，请重试');
  }

  canvas.on('selection:created', updateStickerControls);
  canvas.on('selection:updated', updateStickerControls);
  canvas.on('selection:cleared', updateStickerControls);
}

function updateStickerControls() {
  const hint = document.getElementById('sticker-controls');
  const hasSelection = canvas && canvas.getActiveObject();
  if (hint) hint.classList.toggle('hidden', !hasSelection);
}

function deleteSelectedSticker() {
  if (!canvas) return;
  const active = canvas.getActiveObject();
  if (active) {
    canvas.remove(active);
    canvas.discardActiveObject();
    canvas.renderAll();
    updateStickerControls();
  }
}

function addSticker(emoji) {
  if (!canvas) {
    showToast('请先上传图片');
    return;
  }
  const size = canvas.getWidth();
  const text = new fabric.Text(emoji, {
    fontSize: 36,
    left: size * 0.25 + Math.random() * size * 0.3,
    top: size * 0.25 + Math.random() * size * 0.3,
    selectable: true,
    hasControls: true,
    cornerColor: '#4A90E2',
    cornerStrokeColor: '#fff',
    cornerSize: 8,
    transparentCorners: false,
  });
  canvas.add(text);
  canvas.setActiveObject(text);
  canvas.renderAll();
  updateStickerControls();
}

async function resetCanvas() {
  if (canvas && currentImage) {
    canvas.clear();
    canvas.backgroundColor = '#ffffff';
    const size = canvas.getWidth();
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    try {
      const filteredDataUrl = await renderFilter(currentImage, selectedModel, offscreen);
      fabric.Image.fromURL(filteredDataUrl, (img) => {
        if (!img || !canvas) return;
        const scale = Math.min((size - 40) / (img.width || 1), (size - 40) / (img.height || 1));
        img.set({
          scaleX: scale,
          scaleY: scale,
          left: (size - (img.width || 100) * scale) / 2,
          top: (size - (img.height || 100) * scale) / 2,
          selectable: true,
          hasControls: true,
          cornerColor: '#4A90E2',
          cornerStrokeColor: '#fff',
          cornerSize: 8,
          transparentCorners: false,
        });
        canvas.add(img);
        canvas.renderAll();
      }, { crossOrigin: 'anonymous' });
    } catch (err) {
      console.error('resetCanvas error:', err);
    }
  }
}

// ========== Generate (Apply Filter) ==========
async function generateSketch() {
  if (!currentImage && !canvas) {
    showToast('请先上传图片');
    return;
  }

  showLoading('AI 风格化中...');

  const steps = ['读取中...', '灰度处理...', '边缘检测...', '渲染中...'];
  const loadingText = document.getElementById('loading-text');
  let step = 0;
  const stepTimer = setInterval(() => {
    step++;
    if (step < steps.length) loadingText.textContent = steps[step];
  }, 400);

  await new Promise(r => setTimeout(r, 1800));
  clearInterval(stepTimer);

  // Render final with stickers baked in
  const size = canvas.getWidth();
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = size;
  exportCanvas.height = size;
  const exportCtx = exportCanvas.getContext('2d');
  exportCtx.fillStyle = '#ffffff';
  exportCtx.fillRect(0, 0, size, size);

  // Render fabric canvas to export canvas
  const dataUrl = canvas.toDataURL({ format: 'png', multiplier: 1 });
  const finalImg = new Image();
  finalImg.src = dataUrl;
  await new Promise(resolve => {
    finalImg.onload = () => {
      exportCtx.drawImage(finalImg, 0, 0, size, size);
      resolve();
    };
    finalImg.onerror = resolve;
  });

  currentResultImage = exportCanvas.toDataURL('image/png');

  // Save history
  const meta = {
    id: Date.now(),
    image: currentResultImage,
    time: new Date().toLocaleString(),
    filter: selectedModel,
    brand: selectedBrand,
  };
  history.unshift(meta);
  localStorage.setItem('sketchjoy_v4_history', JSON.stringify(history.slice(0, 50)));

  hideLoading();

  document.getElementById('result-image').src = currentResultImage;
  const metaContainer = document.getElementById('result-meta');
  if (metaContainer) {
    const filterName = FILTERS[selectedModel]?.name || selectedModel;
    const brandName = selectedBrand ? BRAND_INFO[selectedBrand]?.name : '未选择品牌';
    metaContainer.innerHTML = `
      <span class="result-meta-tag">${filterName}</span>
      <span class="result-meta-tag">${brandName}</span>
      <span class="result-meta-tag">${new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
    `;
  }

  switchTab('result');
  showToast('生成成功！');
}

// ========== Result ==========
function downloadResult() {
  if (!currentResultImage) return;
  const a = document.createElement('a');
  a.href = currentResultImage;
  a.download = 'sketchjoy-' + Date.now() + '.png';
  a.click();
  showToast('保存成功');
}

function goToPublish() {
  const preview = document.getElementById('publish-preview');
  if (preview) preview.querySelector('img').src = currentResultImage;
  switchTab('publish');
}

function shareResult() {
  if (navigator.share) {
    navigator.share({ title: '我的趣贴作品', text: '我用趣贴 SketchJoy 做了这个！', url: currentResultImage }).catch(() => {});
  } else {
    showToast('长按图片即可保存分享');
  }
}

// ========== Publish ==========
function doPublish() {
  const title = document.getElementById('publish-title')?.value?.trim() || '我的作品';
  const desc = document.getElementById('publish-desc')?.value?.trim() || '';
  const newPost = {
    id: 'p' + Date.now(),
    title, desc,
    user: '我', avatar: '😀',
    image: currentResultImage,
    likes: 0, liked: false,
    time: '刚刚',
    tags: ['#我的'],
    filter: selectedModel,
  };
  galleryPosts.unshift(newPost);
  showToast('发布成功！');
  switchTab('gallery');
}

// ========== Gallery ==========
let galleryRendered = false;

function renderGallery() {
  const main = document.querySelector('#page-gallery main');
  if (!main) return;
  if (galleryRendered && main.children.length > 0) return;

  main.innerHTML = galleryPosts.map((post, i) => `
    <article class="masonry-item break-inside-avoid bg-white rounded-2xl shadow-md overflow-hidden border border-outline-variant/30 flex flex-col">
      <div class="relative w-full aspect-[3/4] bg-surface-container-low cursor-pointer" onclick="showGalleryDetail(${i})">
        <div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 skeleton"></div>
        <img src="${post.image}" class="absolute inset-0 w-full h-full object-cover img-fade" alt="${post.title}"
             onload="this.classList.add('loaded'); this.previousElementSibling.classList.add('hidden')"
             style="${post.image ? '' : 'display:none'}">
      </div>
      <div class="p-3 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-xs">${post.avatar}</div>
          <span class="text-xs text-on-surface-variant truncate max-w-[60px]">${post.user}</span>
        </div>
        <div class="flex items-center gap-1 text-on-surface-variant">
          <span class="material-symbols-outlined text-sm ${post.liked ? 'text-error icon-fill' : ''}">favorite</span>
          <span class="font-display text-xs">${post.likes > 999 ? (post.likes/1000).toFixed(1) + 'k' : post.likes}</span>
        </div>
      </div>
    </article>
  `).join('');
  galleryRendered = true;
}

function showGalleryDetail(index) {
  const post = galleryPosts[index];
  if (!post) return;
  document.getElementById('detail-image').src = post.image;
  document.getElementById('detail-avatar').textContent = post.avatar;
  document.getElementById('detail-author').textContent = post.user;
  document.getElementById('detail-time').textContent = post.time;
  document.getElementById('detail-title').textContent = post.title;
  document.getElementById('detail-desc').textContent = post.desc;
  document.getElementById('detail-tags').innerHTML = post.tags.map(t =>
    `<span class="px-3 py-1 bg-primary-fixed text-primary rounded-full text-xs font-bold">${t}</span>`
  ).join('');
  document.getElementById('detail-like-count').textContent = post.likes;
  const likeIcon = document.getElementById('detail-like-icon');
  likeIcon.style.fontVariationSettings = post.liked ? "'FILL' 1" : "'FILL' 0";
  likeIcon.classList.toggle('text-error', post.liked);
  const favIcon = document.getElementById('detail-fav-icon');
  favIcon.style.fontVariationSettings = favorites.includes(post.id) ? "'FILL' 1" : "'FILL' 0";
  favIcon.classList.toggle('text-tertiary', favorites.includes(post.id));
  switchTab('gallery-detail');
}

function toggleDetailLike() {
  const title = document.getElementById('detail-title')?.textContent;
  const post = galleryPosts.find(p => p.title === title);
  if (post) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    showGalleryDetail(galleryPosts.indexOf(post));
  }
}

function toggleDetailFavorite() {
  const title = document.getElementById('detail-title')?.textContent;
  const post = galleryPosts.find(p => p.title === title);
  if (post) {
    const idx = favorites.indexOf(post.id);
    if (idx >= 0) { favorites.splice(idx, 1); showToast('已取消收藏'); }
    else { favorites.push(post.id); showToast('收藏成功'); }
    showGalleryDetail(galleryPosts.indexOf(post));
  }
}

function copyHomework() {
  showToast('已复制参数，开始制作！');
  switchTab('create');
}

// ========== History ==========
function renderHistory() {
  const grid = document.getElementById('history-grid');
  const empty = document.getElementById('history-empty');
  if (!grid || !empty) return;

  if (history.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
    empty.classList.add('flex');
  } else {
    grid.classList.remove('hidden');
    empty.classList.add('hidden');
    empty.classList.remove('flex');
    grid.innerHTML = history.map(h => `
      <div class="bg-white rounded-xl overflow-hidden shadow-md border border-outline-variant/30 cursor-pointer" onclick="viewHistory('${h.id}')">
        <div class="w-full aspect-square bg-gradient-to-br from-gray-200 to-gray-300 skeleton relative">
          <img src="${h.image}" class="absolute inset-0 w-full h-full object-cover img-fade" alt="历史作品"
               onload="this.classList.add('loaded'); this.parentElement.classList.remove('skeleton','bg-gradient-to-br','from-gray-200','to-gray-300')">
        </div>
        <p class="text-xs text-outline p-2 text-center">${h.time}</p>
      </div>
    `).join('');
  }
}

function viewHistory(id) {
  const item = history.find(h => h.id == id);
  if (item) {
    currentResultImage = item.image;
    document.getElementById('result-image').src = item.image;
    const metaContainer = document.getElementById('result-meta');
    if (metaContainer) {
      const filterName = item.filter ? (FILTERS[item.filter]?.name || item.filter) : '未知';
      const brandName = item.brand ? (BRAND_INFO[item.brand]?.name || item.brand) : '未选择品牌';
      metaContainer.innerHTML = `
        <span class="result-meta-tag">${filterName}</span>
        <span class="result-meta-tag">${brandName}</span>
        <span class="result-meta-tag">${item.time}</span>
      `;
    }
    switchTab('result');
  }
}

// ========== Recharge ==========
let selectedRechargeAmount = null;

function showRecharge() { selectedRechargeAmount = null; switchTab('recharge'); }

function renderRechargeDefault() {
  const cards = document.querySelectorAll('#page-recharge .recharge-card');
  cards.forEach(card => {
    card.classList.remove('selected');
    if (card.dataset.recommended === 'true') {
      card.classList.add('selected');
      selectedRechargeAmount = parseInt(card.dataset.amount);
    }
  });
}

function recharge(amount, el) {
  document.querySelectorAll('#page-recharge .recharge-card').forEach(d => d.classList.remove('selected'));
  el?.classList.add('selected');
  selectedRechargeAmount = amount;
}

function doRecharge() {
  showLoading('充值中...');
  setTimeout(() => {
    hideLoading();
    showToast('充值功能即将上线，敬请期待！');
    switchTab('mine');
  }, 1000);
}

// ========== VIP ==========
function buyVip(type) {
  const pkg = VIP_PACKAGES.find(p => p.type === type);
  showToast(`会员功能即将上线，${pkg?.name || type}敬请期待！`);
}

// ========== Invite ==========
function shareInvite() {
  const text = '我用趣贴制作了超可爱的风格化杯贴，快来试试！邀请码：SK888666';
  if (navigator.share) {
    navigator.share({ title: '趣贴 SketchJoy', text, url: 'https://sketchjoy.com/invite?code=SK888666' }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text + ' https://sketchjoy.com/invite?code=SK888666');
    showToast('邀请内容已复制');
  }
}

// ========== Help ==========
function toggleFaq(el) {
  const content = el.nextElementSibling;
  const icon = el.querySelector('.material-symbols-outlined');
  if (!content || !icon) return;
  const isOpen = content.classList.contains('open');
  if (isOpen) {
    content.classList.remove('open');
    content.style.maxHeight = '0';
    icon.style.transform = 'rotate(0deg)';
  } else {
    content.classList.add('open');
    content.style.maxHeight = content.scrollHeight + 'px';
    icon.style.transform = 'rotate(180deg)';
  }
}

// ========== Swipe Back ==========
function initSwipeBack() {
  let startX = 0, startY = 0;
  const THRESHOLD = 80, EDGE = 24;
  document.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = Math.abs(e.changedTouches[0].clientY - startY);
    if (startX < EDGE && dx > THRESHOLD && dx > dy) {
      const back = ROUTE_BACK_MAP[currentRoute];
      if (back) switchTab(back);
    }
  }, { passive: true });
}

// ========== Init ==========
document.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('hashchange', () => {
    const route = window.location.hash.replace('#/', '').replace('#', '') || 'home';
    if (route !== currentRoute) switchTab(route);
  });

  const initialRoute = window.location.hash.replace('#/', '').replace('#', '') || 'home';
  switchTab(initialRoute, true);

  initSwipeBack();

  document.addEventListener('keydown', e => {
    if ((e.key === 'Delete' || e.key === 'Backspace') &&
        (!document.activeElement || document.activeElement.tagName === 'BODY' || document.activeElement.tagName === 'DIV')) {
      deleteSelectedSticker();
    }
  });
});