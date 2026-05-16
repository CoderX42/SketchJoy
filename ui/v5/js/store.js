// ============================================
// v5 - Shared Store (localStorage-backed)
// ============================================

const Store = {
  // ---- State ----
  _state: {
    user: { points: 999, freeCount: 999 },
    selectedBrand: null,
    selectedFilter: 'grayscale',
    currentImage: null,   // base64 data URL
    resultImage: null,     // base64 data URL
    favorites: [],
    history: [],
    gallery: [
      {
        id: 'p1', title: '星空下的漫步', desc: '尝试了新的滤镜组合，呈现出一种轻盈浪漫的质感。',
        user: 'Luna Sketches', avatar: '😀', likes: 128, liked: false, time: '2 小时前',
        tags: ['#情侣', '#浪漫'], filter: 'sketch', image: ''
      },
      {
        id: 'p2', title: '咖啡时光', desc: '周末的咖啡店，一杯奶茶一份甜点。',
        user: 'SketcherX', avatar: '🤓', likes: 856, liked: false, time: '5 小时前',
        tags: ['#奶茶', '#日常'], filter: 'grayscale', image: ''
      },
      {
        id: 'p3', title: '山水意境', desc: '用滤镜表达山水画的意境。',
        user: 'MiaDraws', avatar: '😊', likes: 2412, liked: true, time: '1 天前',
        tags: ['#风景', '#国风'], filter: 'pencil', image: ''
      },
      {
        id: 'p4', title: '街头时尚', desc: '街头的时尚穿搭，酷酷的。',
        user: 'LineMaster', avatar: '😎', likes: 432, liked: false, time: '2 天前',
        tags: ['#穿搭', '#潮流'], filter: 'sketch', image: ''
      },
    ],
  },

  // ---- Init ----
  init() {
    const h = localStorage.getItem('sketchjoy_v5_history');
    if (h) {
      try { this._state.history = JSON.parse(h); } catch {}
    }
    const f = localStorage.getItem('sketchjoy_v5_favorites');
    if (f) {
      try { this._state.favorites = JSON.parse(f); } catch {}
    }
  },

  // ---- Getters ----
  get(key) { return this._state[key]; },

  // ---- Setters ----
  set(key, val) {
    this._state[key] = val;
    if (key === 'history') {
      localStorage.setItem('sketchjoy_v5_history', JSON.stringify(val.slice(0, 50)));
    }
    if (key === 'favorites') {
      localStorage.setItem('sketchjoy_v5_favorites', JSON.stringify(val));
    }
  },

  // ---- User ----
  addHistory(record) {
    const h = this._state.history;
    h.unshift({ id: Date.now(), time: new Date().toLocaleString(), ...record });
    this.set('history', h.slice(0, 50));
  },

  toggleFavorite(id) {
    const f = this._state.favorites;
    const idx = f.indexOf(id);
    if (idx >= 0) { f.splice(idx, 1); } else { f.push(id); }
    this.set('favorites', [...f]);
  },

  toggleLike(postId) {
    const posts = this._state.gallery;
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    // Trigger re-render by reassigning
    this._state.gallery = [...posts];
  },

  publishPost(post) {
    this._state.gallery.unshift(post);
    this._state.gallery = [...this._state.gallery];
  },
};

// ---- Constants ----
const BRAND_INFO = {
  bawachaji: { name: '霸王茶姬', emoji: '🍵', color: 'from-amber-100 to-amber-50', tag: '人气最高' },
  xichai:    { name: '喜茶',     emoji: '🧋', color: 'from-green-100 to-green-50',  tag: '新品推荐' },
  chayan:    { name: '茶颜悦色', emoji: '🥤', color: 'from-orange-100 to-orange-50', tag: '国风代表' },
  molihua:   { name: '茉莉奶白', emoji: '🌸', color: 'from-pink-100 to-pink-50',   tag: '清新风格' },
};

const FILTER_INFO = {
  original:  { name: '原图',     icon: '🌈', desc: '保留原始色彩' },
  grayscale: { name: '灰度',     icon: '⬛', desc: '经典黑白风格' },
  sketch:    { name: '素描',     icon: '✏️', desc: '边缘线条轮廓' },
  pencil:    { name: '彩色铅笔', icon: '🖍️', desc: '铅笔画质感' },
};

const FILTER_KEYS = ['original', 'grayscale', 'sketch', 'pencil'];

const STICKERS = ['❤️','⭐','✨','🎀','🌸','🍀','🦋','🎵','🌙','🔥','🌺','🎬','🍑','🏔️','🎡'];

Store.init();