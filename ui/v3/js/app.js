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

function navigateTo(route) {
  window.location.hash = route;
}

function getRouteFromHash() {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  return hash || 'home';
}

// ========== Page Switching with Animation ==========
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

  // Render dynamic content before showing
  if (tab === 'gallery') renderGallery();
  if (tab === 'history') renderHistory();
  if (tab === 'create') renderBrandBar();
  if (tab === 'recharge') renderRechargeDefault();

  if (skipAnimation || !currentPage) {
    pages.forEach(p => p.classList.remove('active'));
    nextPage.classList.remove('hidden');
    nextPage.classList.add('active');
    window.scrollTo(0, 0);
    return;
  }

  // Animate out current
  currentPage.classList.add('slide-out-left');
  currentPage.classList.remove('active');

  setTimeout(() => {
    currentPage.classList.add('hidden');
    currentPage.classList.remove('slide-out-left');

    // Show next
    pages.forEach(p => p.classList.add('hidden'));
    nextPage.classList.remove('hidden');
    // Force reflow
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
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// ========== Loading with Steps ==========
let loadingInterval = null;

function showLoading(text = '生成中...') {
  const loading = document.getElementById('loading');
  const loadingText = document.getElementById('loading-text');
  loadingText.textContent = text;
  loading.classList.remove('hidden');

  // Animate steps
  const steps = document.querySelectorAll('.loading-step');
  let stepIdx = 0;
  steps.forEach((s, i) => s.classList.toggle('active', i === 0));
  loadingInterval = setInterval(() => {
    stepIdx = (stepIdx + 1) % steps.length;
    steps.forEach((s, i) => s.classList.toggle('active', i <= stepIdx));
  }, 600);
}

function hideLoading() {
  const loading = document.getElementById('loading');
  loading.classList.add('hidden');
  if (loadingInterval) {
    clearInterval(loadingInterval);
    loadingInterval = null;
  }
}

// ========== Brand Bar (Create Page) ==========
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
  const info = BRAND_INFO[brand];
  showToast(`已选择: ${info.name}`);
  renderBrandBar();
}

// ========== Model Selection ==========
function selectModel(el) {
  document.querySelectorAll('.model-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedModel = el.dataset.model;
}

// ========== Image Upload ==========
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) {
    showToast('图片大小不能超过 10MB');
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    currentImage = e.target.result;
    initCanvas(e.target.result);
  };
  reader.readAsDataURL(file);
}

// ========== Canvas ==========
function initCanvas(imageUrl) {
  document.getElementById('upload-placeholder')?.classList.add('hidden');
  const canvasEl = document.getElementById('cup-canvas');
  canvasEl?.classList.remove('hidden');

  const container = document.getElementById('canvas-container');
  const size = Math.min(container.clientWidth - 32, 380);

  if (!canvas) {
    canvas = new fabric.Canvas('cup-canvas', {
      width: size,
      height: size,
      backgroundColor: '#ffffff'
    });
  } else {
    canvas.setWidth(size);
    canvas.setHeight(size);
    canvas.clear();
    canvas.backgroundColor = '#ffffff';
  }

  fabric.Image.fromURL(imageUrl, (img) => {
    const scale = Math.min((size - 40) / img.width, (size - 40) / img.height);
    img.set({
      scaleX: scale,
      scaleY: scale,
      left: (size - img.width * scale) / 2,
      top: (size - img.height * scale) / 2,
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

  // Show sticker delete hint when object selected
  canvas.on('selection:created', () => updateStickerControls());
  canvas.on('selection:updated', () => updateStickerControls());
  canvas.on('selection:cleared', () => updateStickerControls());
}

function updateStickerControls() {
  const hint = document.getElementById('sticker-controls');
  const hasSelection = canvas && canvas.getActiveObject();
  if (hint) {
    hint.classList.toggle('hidden', !hasSelection);
  }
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
    left: size * 0.3 + Math.random() * size * 0.3,
    top: size * 0.3 + Math.random() * size * 0.3,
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

function resetCanvas() {
  if (canvas && currentImage) {
    canvas.clear();
    canvas.backgroundColor = '#ffffff';
    const size = canvas.getWidth();
    fabric.Image.fromURL(currentImage, (img) => {
      const scale = Math.min((size - 40) / img.width, (size - 40) / img.height);
      img.set({
        scaleX: scale,
        scaleY: scale,
        left: (size - img.width * scale) / 2,
        top: (size - img.height * scale) / 2,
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
  }
}

// ========== Generate ==========
async function generateSketch() {
  if (!currentImage && !canvas) {
    showToast('请先上传图片');
    return;
  }

  const cost = MODELS[selectedModel];
  if (USER.freeCount <= 0 && USER.points < cost) {
    const go = confirm(`积分不足，当前需要 ${cost} 积分。是否前往充值？`);
    if (go) switchTab('recharge');
    return;
  }

  showLoading('AI 生成中...');

  // Simulate step progression
  const texts = ['上传中...', '解析中...', '生成中...', '渲染中...'];
  const loadingText = document.getElementById('loading-text');
  let step = 0;
  const stepTimer = setInterval(() => {
    step++;
    if (step < texts.length) loadingText.textContent = texts[step];
  }, 500);

  await new Promise(r => setTimeout(r, 2200));
  clearInterval(stepTimer);

  const resultImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ5pAj5dB1PBkpvNBYMghjhlNfDVz1iDVk3Ck3hLeA3yjfVXLfr8LXY8AEMkdtrReOovlHze8NJ13ut_3Xrg46JbkNe4M0wj_X_OePkUNQ11zuRVHAlQcSm2PdRc1Oxw40N0k9EoR-29BgbESE8tSSo0WWJpQzp6YnVai-v2mG4uWk1tqmok9xhqcgtX5gmBc1A5tAiAwv0fZVSh9sMRtx0S8qIryhS8exObFn6upjCNrsmAgLKEJwW_hFNws6FskC80Vaup3kJkY2',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDqQmubqf59wRxaTBZ2IdShbLEySL1gRY2F3N0d0ZXfD2WuX6BCkFm2JtkkIfysdgAAKxLUvKhIA9-LNLfFFdUB0XfZtM38kIGq0NigMPlBRhgaGYf7pctJe81H9UA7hmc9o6whbxvbnH-N-HCnWsWKLkQhNwf6NTRBrgenAdMnWAuBUqxxOuzsN6CJqOGEnYrAx9M0rG1vplLQxfK2F7PwqhKdPqJQu6IMTvWv437SO_Yv4WcIirX4J0Tw74TXgJPv4B2PngWsf2SZ'
  ];
  currentResultImage = resultImages[Math.floor(Math.random() * resultImages.length)];

  if (USER.freeCount > 0) {
    USER.freeCount--;
  } else {
    USER.points -= cost;
  }

  const meta = {
    id: Date.now(),
    image: currentResultImage,
    time: new Date().toLocaleString(),
    model: selectedModel,
    brand: selectedBrand,
  };
  history.unshift(meta);
  localStorage.setItem('sketchjoy_history', JSON.stringify(history.slice(0, 50)));

  hideLoading();

  // Update result page
  document.getElementById('result-image').src = currentResultImage;
  const metaContainer = document.getElementById('result-meta');
  if (metaContainer) {
    const modelName = MODEL_INFO[selectedModel]?.name || selectedModel;
    const brandName = selectedBrand ? BRAND_INFO[selectedBrand]?.name : '未选择品牌';
    metaContainer.innerHTML = `
      <span class="result-meta-tag">${modelName}</span>
      <span class="result-meta-tag">${brandName}</span>
      <span class="result-meta-tag">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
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
  a.download = 'sketchjoy-' + Date.now() + '.jpg';
  a.click();
  showToast('保存成功');
}

function goToPublish() {
  const preview = document.getElementById('publish-preview');
  if (preview) preview.querySelector('img').src = currentResultImage;
  switchTab('publish');
}

// ========== Publish ==========
function doPublish() {
  const title = document.getElementById('publish-title')?.value?.trim() || '我的作品';
  const desc = document.getElementById('publish-desc')?.value?.trim() || '';
  const newPost = {
    id: 'p' + Date.now(),
    title,
    desc,
    user: '我',
    avatar: '😀',
    image: currentResultImage,
    likes: 0,
    liked: false,
    time: '刚刚',
    tags: ['#我的']
  };
  galleryPosts.unshift(newPost);
  USER.points += 2;
  showToast('发布成功！+2 积分');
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
        <img src="${post.image}" class="w-full h-full object-cover img-fade" alt="${post.title}" onload="this.classList.add('loaded')">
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
  const isFav = favorites.includes(post.id);
  favIcon.style.fontVariationSettings = isFav ? "'FILL' 1" : "'FILL' 0";
  favIcon.classList.toggle('text-tertiary', isFav);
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
    if (idx >= 0) {
      favorites.splice(idx, 1);
      showToast('已取消收藏');
    } else {
      favorites.push(post.id);
      showToast('收藏成功');
    }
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
        <img src="${h.image}" class="w-full aspect-square object-cover img-fade" alt="历史作品" onload="this.classList.add('loaded')">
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
      const modelName = item.model ? (MODEL_INFO[item.model]?.name || item.model) : '未知模型';
      const brandName = item.brand ? (BRAND_INFO[item.brand]?.name || item.brand) : '未选择品牌';
      metaContainer.innerHTML = `
        <span class="result-meta-tag">${modelName}</span>
        <span class="result-meta-tag">${brandName}</span>
        <span class="result-meta-tag">${item.time}</span>
      `;
    }
    switchTab('result');
  }
}

// ========== Recharge ==========
let selectedRechargeAmount = null;

function showRecharge() {
  selectedRechargeAmount = null;
  switchTab('recharge');
}

function renderRechargeDefault() {
  // Highlight recommended package on first render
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
  const pkg = RECHARGE_PACKAGES.find(p => p.amount === (selectedRechargeAmount || 10));
  const amount = pkg?.amount || 10;
  showLoading('充值中...');
  setTimeout(() => {
    USER.points += amount;
    hideLoading();
    showToast(`充值成功！+${amount} 积分`);
    switchTab('mine');
  }, 1000);
}

// ========== VIP ==========
function buyVip(type) {
  const pkg = VIP_PACKAGES.find(p => p.type === type);
  const name = pkg?.name || type;
  showLoading('开通中...');
  setTimeout(() => {
    hideLoading();
    showToast(`开通成功！成为 ${name} 会员`);
    switchTab('mine');
  }, 1000);
}

// ========== Invite ==========
function shareInvite() {
  const text = '我用趣贴制作了超可爱的 AI 素描杯贴，快来试试！邀请码：SK888666';
  const url = 'https://sketchjoy.com/invite?code=SK888666';
  if (navigator.share) {
    navigator.share({ title: '趣贴 SketchJoy', text, url }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(`${text} ${url}`);
    showToast('邀请内容已复制');
  } else {
    showToast('请手动复制邀请码: SK888666');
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
  let startX = 0;
  let startY = 0;
  const SWIPE_THRESHOLD = 80;
  const EDGE_ZONE = 24;

  document.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const dx = endX - startX;
    const dy = endY - startY;

    if (startX < EDGE_ZONE && dx > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      const backTarget = ROUTE_BACK_MAP[currentRoute];
      if (backTarget) {
        switchTab(backTarget);
      }
    }
  }, { passive: true });
}

// ========== Share Result ==========
function shareResult() {
  if (!currentResultImage) return;
  if (navigator.share) {
    navigator.share({
      title: '我的 AI 素描杯贴',
      text: '看看我用趣贴 SketchJoy 生成的素描杯贴！',
      url: currentResultImage
    }).catch(() => {});
  } else {
    showToast('长按图片即可保存分享');
  }
}

// ========== Init ==========
document.addEventListener('DOMContentLoaded', () => {
  // Hash router
  window.addEventListener('hashchange', () => {
    const route = getRouteFromHash();
    if (route !== currentRoute) {
      switchTab(route);
    }
  });

  // Initial route
  const initialRoute = getRouteFromHash();
  switchTab(initialRoute, true);

  // Swipe back
  initSwipeBack();

  // Keyboard delete for stickers
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      const activeEl = document.activeElement;
      if (!activeEl || activeEl.tagName === 'BODY' || activeEl.tagName === 'DIV') {
        deleteSelectedSticker();
      }
    }
  });

  // Sync sticker scroll with keyboard hint
  const createPage = document.getElementById('page-create');
  if (createPage) {
    createPage.addEventListener('click', (e) => {
      if (e.target.closest('#canvas-container')) {
        // canvas click handled by fabric
      }
    });
  }
});