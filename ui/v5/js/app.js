// ============================================
// v5 - Shared App Utilities
// ============================================

/** Navigate to a page */
function go(page) {
  window.location.href = page + '.html';
}

/** Toast notification */
function showToast(msg, duration = 2000) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  if (t._tm) clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove('show'), duration);
}

/** Loading modal */
let _loadingResolve = null;
function showLoading(msg = '处理中...') {
  let modal = document.getElementById('loading-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'loading-modal';
    modal.className = 'loading-modal';
    modal.innerHTML = `
      <div class="loading-box">
        <div class="loading-spinner"></div>
        <p class="font-medium" id="loading-msg" style="font-family:var(--font-body);font-size:15px;color:var(--on-surface)">处理中...</p>
        <div class="loading-steps">
          <div class="loading-step active"></div>
          <div class="loading-step"></div>
          <div class="loading-step"></div>
          <div class="loading-step"></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }
  const msgEl = document.getElementById('loading-msg');
  if (msgEl) msgEl.textContent = msg;
  modal.classList.remove('hidden');
  modal.classList.remove('show');

  // Animate steps
  let step = 0;
  const steps = modal.querySelectorAll('.loading-step');
  const stepTimer = setInterval(() => {
    step = (step + 1) % steps.length;
    steps.forEach((s, i) => s.classList.toggle('active', i <= step));
  }, 500);

  _loadingResolve = () => {
    clearInterval(stepTimer);
    modal.classList.add('hidden');
    _loadingResolve = null;
  };
}

function hideLoading() {
  if (_loadingResolve) _loadingResolve();
}

/** Process single image file → base64 */
function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = e => res(e.target.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

/** Set active tabbar item */
function initTabBar(currentPage) {
  const map = { home: 0, gallery: 1, history: 2, mine: 3 };
  const idx = map[currentPage];
  if (idx == null) return;
  document.querySelectorAll('.tab-item').forEach((t, i) => {
    t.classList.toggle('active', i === idx);
  });
}

/** Generate action bar HTML for detail pages */
function detailActionBarHTML(post) {
  const liked = post.liked ? 'icon-fill text-error' : '';
  const favActive = Store.get('favorites').includes(post.id) ? 'icon-fill text-tertiary' : '';
  return `
    <div class="action-bar" id="action-bar">
      <button class="flex items-center gap-1" onclick="onLike()" aria-label="点赞">
        <span class="material-symbols-outlined ${liked}" id="like-icon">favorite</span>
        <span id="like-count" class="text-sm font-medium" style="color:var(--on-surface-variant)">${post.likes}</span>
      </button>
      <button onclick="onComment()" aria-label="评论">
        <span class="material-symbols-outlined" style="color:var(--on-surface-variant)">chat_bubble_outline</span>
      </button>
      <button onclick="onFav()" aria-label="收藏">
        <span class="material-symbols-outlined ${favActive}" id="fav-icon">star_outline</span>
      </button>
      <div style="flex:1"></div>
      <button class="btn btn-primary" style="height:40px;font-size:13px;padding:0 16px" onclick="onCopyWork()">
        <span class="material-symbols-outlined text-sm icon-fill">content_copy</span>
        抄作业
      </button>
    </div>`;
}

/** On Like */
function onLike() {
  const id = document.getElementById('post-id')?.value;
  if (!id) return;
  Store.toggleLike(id);
  const post = Store.get('gallery').find(p => p.id === id);
  if (!post) return;
  const icon = document.getElementById('like-icon');
  const count = document.getElementById('like-count');
  if (icon) {
    icon.classList.toggle('icon-fill', post.liked);
    icon.classList.toggle('text-error', post.liked);
    icon.classList.toggle('text-on-surface-variant', !post.liked);
  }
  if (count) count.textContent = post.likes;
}

/** On Fav */
function onFav() {
  const id = document.getElementById('post-id')?.value;
  if (!id) return;
  Store.toggleFavorite(id);
  const icon = document.getElementById('fav-icon');
  const isFav = Store.get('favorites').includes(id);
  if (icon) {
    icon.classList.toggle('icon-fill', isFav);
    icon.classList.toggle('text-tertiary', isFav);
    icon.classList.toggle('text-on-surface-variant', !isFav);
  }
  showToast(isFav ? '已收藏' : '已取消收藏');
}

/** On Copy Work */
function onCopyWork() {
  showToast('已复制参数，开始制作！');
  setTimeout(() => go('create'), 600);
}

/** On Comment */
function onComment() {
  showToast('评论功能即将上线');
}

/** Share result image */
function shareResult() {
  const src = document.getElementById('result-img')?.src;
  if (!src) return;
  if (navigator.share) {
    navigator.share({ title: '我的趣贴作品', text: '我用趣贴 SketchJoy 做了这个！', url: src }).catch(() => {});
  } else {
    showToast('长按图片即可保存分享');
  }
}

/** Download result */
function downloadResult() {
  const src = document.getElementById('result-img')?.src;
  if (!src) return;
  const a = document.createElement('a');
  a.href = src;
  a.download = `sketchjoy-${Date.now()}.png`;
  a.click();
  showToast('保存成功');
}

/** Set cookie (for page params) */
function setPostParam(id) {
  let inp = document.getElementById('post-id');
  if (!inp) {
    inp = document.createElement('input');
    inp.type = 'hidden';
    inp.id = 'post-id';
    document.body.appendChild(inp);
  }
  inp.value = id;
}

/** Format likes count */
function fmtLikes(n) {
  return n > 999 ? (n/1000).toFixed(1) + 'k' : String(n);
}

/** Render gallery masonry from store */
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const posts = Store.get('gallery');
  grid.innerHTML = posts.map((p, i) => `
    <article class="break-inside-avoid card" onclick="go('detail?id=${p.id}')" style="cursor:pointer">
      <div style="position:relative;width:100%;aspect-ratio:3/4;background:var(--surface-container);overflow:hidden">
        <div class="skeleton" style="position:absolute;inset:0;transition:none"></div>
        <img src="${p.image}" alt="${p.title}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0" onload="this.style.opacity='1';this.previousElementSibling.style.display='none'">
      </div>
      <div style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:6px">
          <div style="width:22px;height:22px;border-radius:50%;background:var(--surface-container);display:flex;align-items:center;justify-content:center;font-size:10px">${p.avatar}</div>
          <span style="font-size:11px;color:var(--on-surface-variant);max-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.user}</span>
        </div>
        <div style="display:flex;align-items:center;gap:3px">
          <span class="material-symbols-outlined ${p.liked?'icon-fill text-error':'text-on-surface-variant'}" style="font-size:16px">favorite</span>
          <span style="font-size:11px;color:var(--on-surface-variant);font-family:var(--font-display)">${fmtLikes(p.likes)}</span>
        </div>
      </div>
    </article>`).join('');
}

/** Render history grid */
function renderHistory() {
  const grid = document.getElementById('history-grid');
  const empty = document.getElementById('history-empty');
  const history = Store.get('history');
  if (!grid) return;
  if (history.length === 0) {
    grid.classList.add('hidden');
    if (empty) empty.style.display = '';
  } else {
    if (empty) empty.style.display = 'none';
    grid.classList.remove('hidden');
    grid.innerHTML = history.map(h => `
      <div class="card" style="overflow:hidden;cursor:pointer" onclick="viewHistory(${h.id})">
        <div style="position:relative;aspect-ratio:1;background:var(--surface-container);overflow:hidden">
          <div class="skeleton" style="position:absolute;inset:0"></div>
          <img src="${h.image}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0" onload="this.style.opacity='1';this.previousElementSibling.style.display='none'">
        </div>
        <p style="font-size:11px;color:var(--outline);text-align:center;padding:8px">${h.time}</p>
      </div>`).join('');
  }
}

/** View a history item */
function viewHistory(id) {
  const h = Store.get('history').find(x => x.id === id);
  if (!h) return;
  sessionStorage.setItem('v5_result', JSON.stringify(h));
  go('result');
}

/** Gallery detail page init */
function initDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) { go('gallery'); return; }
  setPostParam(id);
  const post = Store.get('gallery').find(p => p.id === id);
  if (!post) { go('gallery'); return; }

  const img = document.getElementById('detail-img');
  const title = document.getElementById('detail-title');
  const desc = document.getElementById('detail-desc');
  const author = document.getElementById('detail-author');
  const time = document.getElementById('detail-time');
  const tags = document.getElementById('detail-tags');
  const avatar = document.getElementById('detail-avatar');
  const actionBar = document.getElementById('action-bar-wrap');

  if (img) img.src = post.image;
  if (title) title.textContent = post.title;
  if (desc) desc.textContent = post.desc;
  if (author) author.textContent = post.user;
  if (time) time.textContent = post.time;
  if (avatar) avatar.textContent = post.avatar;
  if (tags) tags.innerHTML = post.tags.map(t => `<span class="chip chip-primary">${t}</span>`).join('');
  if (actionBar) actionBar.innerHTML = detailActionBarHTML(post);

  const likeIcon = document.getElementById('like-icon');
  const favIcon = document.getElementById('fav-icon');
  const likeCount = document.getElementById('like-count');
  if (likeIcon) {
    likeIcon.classList.toggle('icon-fill', post.liked);
    likeIcon.classList.toggle('text-error', post.liked);
    likeIcon.classList.toggle('text-on-surface-variant', !post.liked);
  }
  if (likeCount) likeCount.textContent = post.likes;
  const isFav = Store.get('favorites').includes(post.id);
  if (favIcon) {
    favIcon.classList.toggle('icon-fill', isFav);
    favIcon.classList.toggle('text-tertiary', isFav);
    favIcon.classList.toggle('text-on-surface-variant', !isFav);
  }
}

/** Gallery page init */
function initGallery() {
  initTabBar('gallery');
  renderGallery();
}

/** History page init */
function initHistory() {
  initTabBar('history');
  renderHistory();
}

/** Mine page init */
function initMine() {
  initTabBar('mine');
  const pts = document.getElementById('user-points');
  if (pts) pts.textContent = '无限';
}

/** Home page init */
function initHome() {
  initTabBar('home');
}

/** Publish page init */
function initPublish() {
  const src = sessionStorage.getItem('v5_pending_image');
  if (src) {
    const img = document.getElementById('publish-img');
    if (img) img.src = src;
  }
}

/** Do publish */
function doPublish() {
  const title = document.getElementById('publish-title')?.value?.trim() || '我的作品';
  const desc = document.getElementById('publish-desc')?.value?.trim() || '';
  const img = sessionStorage.getItem('v5_pending_image') || '';
  const filter = sessionStorage.getItem('v5_pending_filter') || 'grayscale';
  const brand = sessionStorage.getItem('v5_pending_brand') || '';

  Store.publishPost({
    id: 'p' + Date.now(),
    title, desc,
    user: '我', avatar: '😀',
    image: img,
    likes: 0, liked: false,
    time: '刚刚',
    tags: ['#我的'],
    filter, brand,
  });
  sessionStorage.removeItem('v5_pending_image');
  showToast('发布成功！');
  setTimeout(() => go('gallery'), 800);
}

/** Reset canvas and reload image */
async function resetCanvasWithFilter() {
  const img = Store.get('currentImage');
  if (!img) return;
  const fc = window._fabricCanvas;
  if (!fc) return;
  const filter = Store.get('selectedFilter');
  showLoading('重置中...');
  try {
    const filteredUrl = await renderFilter(img, filter, fc.getElement());
    fabric.Image.fromURL(filteredUrl, (newImg) => {
      // Remove old background
      const objs = fc.getObjects();
      if (objs.length > 0 && window._bgImage) {
        fc.remove(window._bgImage);
      }
      const scale = Math.min((fc.getWidth() - 32) / (newImg.width || 1), (fc.getHeight() - 32) / (newImg.height || 1));
      newImg.set({
        scaleX: scale, scaleY: scale,
        left: (fc.getWidth() - (newImg.width || 100) * scale) / 2,
        top: (fc.getHeight() - (newImg.height || 100) * scale) / 2,
        selectable: false, evented: false,
      });
      fc.add(newImg);
      window._bgImage = newImg;
      fc.renderAll();
      hideLoading();
    }, { crossOrigin: 'anonymous' });
  } catch(e) { showToast('重置失败'); hideLoading(); }
}

/** Select filter and re-render */
async function selectFilter(key) {
  Store.set('selectedFilter', key);
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('selected', c.dataset.filter === key));
  const fc = window._fabricCanvas;
  if (!fc || !window._bgImage) return;
  const imgUrl = window._pendingImage;
  if (!imgUrl) return;
  const canvasEl = fc.getElement();
  showLoading('切换滤镜...');
  try {
    const filteredUrl = await renderFilter(imgUrl, key, canvasEl);
    fabric.Image.fromURL(filteredUrl, (newImg) => {
      const scale = Math.min((fc.getWidth() - 32) / (newImg.width || 1), (fc.getHeight() - 32) / (newImg.height || 1));
      newImg.set({
        scaleX: scale, scaleY: scale,
        left: (fc.getWidth() - (newImg.width || 100) * scale) / 2,
        top: (fc.getHeight() - (newImg.height || 100) * scale) / 2,
        selectable: false, evented: false,
      });
      // Replace bg image, keep stickers
      const objs = fc.getObjects();
      if (objs.length > 0) fc.remove(objs[0]);
      fc.addAt(newImg, 0);
      window._bgImage = newImg;
      fc.renderAll();
      hideLoading();
    }, { crossOrigin: 'anonymous' });
  } catch(e) { showToast('滤镜切换失败'); hideLoading(); }
}

/** Add sticker */
function addSticker(emoji) {
  const canvasEl = document.getElementById('main-canvas');
  if (!canvasEl || !window._fabricCanvas) { showToast('请先上传图片'); return; }
  const fc = window._fabricCanvas;
  const size = fc.getWidth();
  const txt = new fabric.Text(emoji, {
    fontSize: 36,
    left: size * 0.2 + Math.random() * size * 0.4,
    top: size * 0.2 + Math.random() * size * 0.4,
    selectable: true, hasControls: true,
    cornerColor: '#005da7', cornerStrokeColor: '#fff',
    cornerSize: 8, transparentCorners: false,
  });
  fc.add(txt);
  fc.setActiveObject(txt);
  fc.renderAll();
}

/** Delete selected sticker */
function deleteSelected() {
  const fc = window._fabricCanvas;
  if (!fc) return;
  const obj = fc.getActiveObject();
  if (!obj) return;
  // Prevent deleting background image
  if (obj === window._bgImage) { showToast('背景图片无法删除'); return; }
  fc.remove(obj);
  fc.discardActiveObject();
  fc.renderAll();
  updateDeleteBtn();
}

/** Update delete button state */
function updateDeleteBtn() {
  const fc = window._fabricCanvas;
  const btn = document.getElementById('btn-delete');
  if (!btn) return;
  const hasSticker = fc && fc.getObjects().length > 1;
  btn.style.opacity = hasSticker ? '1' : '0.4';
  btn.disabled = !hasSticker;
}

/** Deselect when tapping canvas background */
function setupCanvasTapDeselect() {
  const fc = window._fabricCanvas;
  if (!fc) return;
  fc.on('selection:created', updateDeleteBtn);
  fc.on('selection:updated', updateDeleteBtn);
  fc.on('selection:cleared', updateDeleteBtn);
  // Tap on background to deselect
  fc.on('mouse:down', function(e) {
    if (!e.target) {
      fc.discardActiveObject();
      fc.renderAll();
      updateDeleteBtn();
    }
  });
}

/** Handle image upload */
async function handleUpload(file) {
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) { showToast('图片大小不能超过 20MB'); return; }
  showLoading('读取图片...');
  try {
    const dataUrl = await readFileAsDataURL(file);
    Store.set('currentImage', dataUrl);

    const canvas = document.getElementById('main-canvas');
    const placeholder = document.getElementById('upload-placeholder');
    const overlay = document.getElementById('processing-overlay');

    if (placeholder) placeholder.style.display = 'none';
    if (canvas) {
      canvas.style.display = '';
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientWidth;

      // Init Fabric.js
      if (window._fabricCanvas) {
        window._fabricCanvas.dispose();
        window._fabricCanvas = null;
      }
      window._fabricCanvas = new fabric.Canvas('main-canvas', {
        width: canvas.width,
        height: canvas.height,
        backgroundColor: '#ffffff',
        selection: true,
      });
      const fc = window._fabricCanvas;
      window._pendingImage = dataUrl; // store for filter switching

      const filter = Store.get('selectedFilter');
      const filteredUrl = await renderFilter(dataUrl, filter, canvas);

      await new Promise((res, rej) => {
        fabric.Image.fromURL(filteredUrl, (img) => {
          const scale = Math.min((canvas.width - 32) / (img.width || 1), (canvas.height - 32) / (img.height || 1));
          img.set({
            scaleX: scale, scaleY: scale,
            left: (canvas.width - (img.width || 100) * scale) / 2,
            top: (canvas.height - (img.height || 100) * scale) / 2,
            selectable: false, evented: false,
          });
          fc.add(img);
          window._bgImage = img;
          fc.renderAll();
          renderFilterPreviews(dataUrl);
          res();
        }, { crossOrigin: 'anonymous' });
      });
      hideLoading();
    }
  } catch(e) { showToast('图片读取失败'); console.error(e); hideLoading(); }
}

/** Render filter previews */
async function renderFilterPreviews(imageUrl) {
  const container = document.getElementById('filter-previews');
  if (!container || !imageUrl) return;
  const selected = Store.get('selectedFilter');

  container.innerHTML = FILTER_KEYS.map(key => {
    const info = FILTER_INFO[key];
    return `<button class="filter-chip ${selected === key ? 'selected' : ''}" data-filter="${key}" onclick="selectFilter('${key}')">
      <div class="filter-chip-preview"><canvas id="preview-${key}"></canvas></div>
      <span class="filter-chip-name">${info.icon} ${info.name}</span>
    </button>`;
  }).join('');

  // Render each preview async
  FILTER_KEYS.forEach(key => {
    const c = document.getElementById('preview-' + key);
    if (c) renderFilterPreview(imageUrl, key).then(url => {
      const pc = document.createElement('canvas');
      pc.width = 52; pc.height = 52;
      const tmpImg = new Image();
      tmpImg.onload = () => {
        pc.getContext('2d').drawImage(tmpImg, 0, 0, 52, 52);
        c.getContext('2d').drawImage(pc, 0, 0, 52, 52);
      };
      tmpImg.src = url;
    }).catch(() => {});
  });
}

/** Generate final image */
async function generateResult() {
  const fc = window._fabricCanvas;
  if (!fc) { showToast('请先上传图片'); return; }
  const img = Store.get('currentImage');
  if (!img) { showToast('请先上传图片'); return; }

  showLoading('风格化中...');
  const steps = ['读取中...', '灰度处理...', '边缘检测...', '渲染中...'];
  const msgEl = document.getElementById('loading-msg');
  if (msgEl) msgEl.textContent = steps[0];
  let step = 0;
  const stepTimer = setInterval(() => {
    step++;
    if (step < steps.length && msgEl) msgEl.textContent = steps[step];
  }, 400);

  try {
    // Render fabric canvas to data URL
    const dataUrl = fc.toDataURL({ format: 'png', multiplier: 1 });

    // Save pending result
    sessionStorage.setItem('v5_pending_image', dataUrl);
    sessionStorage.setItem('v5_pending_filter', Store.get('selectedFilter'));
    sessionStorage.setItem('v5_pending_brand', Store.get('selectedBrand') || '');

    // Save to history
    Store.addHistory({
      image: dataUrl,
      filter: Store.get('selectedFilter'),
      brand: Store.get('selectedBrand'),
    });

    clearInterval(stepTimer);
    hideLoading();
    go('result');
  } catch(e) {
    clearInterval(stepTimer);
    hideLoading();
    showToast('生成失败，请重试');
    console.error(e);
  }
}

/** Result page init */
function initResult() {
  const data = sessionStorage.getItem('v5_result');
  let record;
  if (data) {
    try { record = JSON.parse(data); } catch {}
  }
  if (!record) {
    record = { image: sessionStorage.getItem('v5_pending_image') || '', filter: Store.get('selectedFilter'), time: new Date().toLocaleString() };
  }

  const img = document.getElementById('result-img');
  const meta = document.getElementById('result-meta');
  if (img) img.src = record.image;
  if (meta) {
    const finfo = FILTER_INFO[record.filter] || {};
    const binfo = BRAND_INFO[record.brand] || {};
    meta.innerHTML = `
      <span class="result-tag">${finfo.icon || ''} ${finfo.name || record.filter}</span>
      <span class="result-tag">${binfo.emoji || ''} ${binfo.name || '未选品牌'}</span>
      <span class="result-tag">${record.time}</span>`;
  }
}

/** Create page init */
async function initCreate() {
  initTabBar('home');

  // Render filter chips
  const container = document.getElementById('filter-previews');
  const selected = Store.get('selectedFilter');
  if (container) {
    container.innerHTML = FILTER_KEYS.map(key => {
      const info = FILTER_INFO[key];
      return `<button class="filter-chip ${selected === key ? 'selected' : ''}" data-filter="${key}" onclick="selectFilter('${key}')">
        <div class="filter-chip-preview" style="display:flex;align-items:center;justify-content:center;font-size:24px;background:var(--surface-container);color:var(--outline)">${info.icon}</div>
        <span class="filter-chip-name">${info.name}</span>
      </button>`;
    }).join('');
  }

  // Render brand chips
  const brandContainer = document.getElementById('brand-chips');
  if (brandContainer) {
    const sb = Store.get('selectedBrand');
    brandContainer.innerHTML = Object.entries(BRAND_INFO).map(([key, info]) =>
      `<button class="brand-chip ${sb === key ? 'selected' : ''}" data-brand="${key}" onclick="onSelectBrand('${key}')">${info.emoji} ${info.name}</button>`
    ).join('');
  }

  // Sticker bar
  const stickerContainer = document.getElementById('sticker-bar');
  if (stickerContainer) {
    stickerContainer.innerHTML = STICKERS.map(s =>
      `<button class="sticker-btn" onclick="addSticker('${s}')">${s}</button>`
    ).join('');
  }

  // Keyboard delete
  document.addEventListener('keydown', e => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (!document.activeElement || document.activeElement === document.body) deleteSelected();
    }
  });

  // Setup canvas tap to deselect, update delete btn
  setTimeout(() => {
    const fc = window._fabricCanvas;
    if (fc) {
      fc.on('selection:created', updateDeleteBtn);
      fc.on('selection:updated', updateDeleteBtn);
      fc.on('selection:cleared', updateDeleteBtn);
      fc.on('mouse:down', function(e) {
        if (!e.target) {
          fc.discardActiveObject();
          fc.renderAll();
          updateDeleteBtn();
        }
      });
    }
    updateDeleteBtn();
  }, 100);
}

/** Select brand */
function onSelectBrand(key) {
  Store.set('selectedBrand', key);
  document.querySelectorAll('.brand-chip').forEach(c => c.classList.toggle('selected', c.dataset.brand === key));
  const info = BRAND_INFO[key];
  if (info) showToast(`已选择: ${info.name}`);
}

/** Upload trigger */
function triggerUpload() {
  const inp = document.getElementById('file-input');
  if (inp) inp.click();
}

/** FAQ toggle */
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  if (!item) return;
  const isOpen = item.classList.contains('open');
  item.classList.toggle('open', !isOpen);
}