// ========== Data ==========
const USER = { points: 66, freeCount: 999 };
const BRANDS = ['bawachaji', 'xichai', 'chayan', 'molihua'];
const BRAND_INFO = {
  bawachaji: { name: '霸王茶姬', emoji: '🍵', color: 'from-amber-100 to-amber-50', tag: '人气最高' },
  xichai:    { name: '喜茶',     emoji: '🧋', color: 'from-green-100 to-green-50', tag: '新品推荐' },
  chayan:    { name: '茶颜悦色', emoji: '🥤', color: 'from-orange-100 to-orange-50', tag: '国风代表' },
  molihua:   { name: '茉莉奶白', emoji: '🌸', color: 'from-pink-100 to-pink-50', tag: '清新风格' },
};

// 滤镜模式配置（v4 不需要积分，全部免费）
const FILTERS = {
  original: { name: '原图',      desc: '保留原始色彩',      icon: '🌈' },
  grayscale: { name: '灰度',     desc: '经典黑白风格',      icon: '⬛' },
  sketch:   { name: '素描',      desc: '边缘线条轮廓',      icon: '✏️' },
  pencil:   { name: '彩色铅笔',  desc: '铅笔画质感',        icon: '🖍️' },
};
const FILTER_KEYS = ['original', 'grayscale', 'sketch', 'pencil'];

let selectedModel = 'grayscale';
let selectedBrand = null;
let currentImage = null;
let currentResultImage = null;
let canvas = null;
let favorites = [];

// Gallery Data
let galleryPosts = [
  { id: 'p1', title: '星空下的漫步', desc: '尝试了新的滤镜组合，呈现出一种轻盈浪漫的质感。', user: 'Luna Sketches', avatar: '😀', image: '', likes: 128, liked: false, time: '2 小时前', tags: ['#情侣', '#浪漫', '#治愈系'], filter: 'sketch' },
  { id: 'p2', title: '咖啡时光', desc: '周末的咖啡店，一杯奶茶一份甜点。', user: 'SketcherX', avatar: '🤓', image: '', likes: 856, liked: false, time: '5 小时前', tags: ['#奶茶', '#日常'], filter: 'grayscale' },
  { id: 'p3', title: '山水意境', desc: '用滤镜表达山水画的意境。', user: 'MiaDraws', avatar: '😊', image: '', likes: 2412, liked: true, time: '1 天前', tags: ['#风景', '#国风'], filter: 'pencil' },
  { id: 'p4', title: '街头时尚', desc: '街头的时尚穿搭，酷酷的。', user: 'LineMaster', avatar: '😎', image: '', likes: 432, liked: false, time: '2 天前', tags: ['#穿搭', '#潮流'], filter: 'sketch' },
];

// History Data
let history = JSON.parse(localStorage.getItem('sketchjoy_v4_history') || '[]');

// Loading step texts
const LOADING_STEPS = ['读取中...', '处理中...', '渲染中...', '完成'];

// Recharge config (v4 不需要充值，但保留界面)
const RECHARGE_PACKAGES = [
  { amount: 10, price: 10, label: '1积分 = ¥1' },
  { amount: 30, price: 28, label: '约 ¥0.93/积分' },
  { amount: 50, price: 45, label: '约 ¥0.90/积分' },
  { amount: 100, price: 80, label: '约 ¥0.80/积分', recommended: true },
];

// VIP config (v4 不需要 VIP，但保留界面)
const VIP_PACKAGES = [
  { type: 'month', name: '月卡', days: 30, price: 19 },
  { type: 'quarter', name: '季卡', days: 90, price: 49, recommended: true },
  { type: 'year', name: '年卡', days: 365, price: 169 },
];

// Stickers
const STICKERS = ['❤️', '⭐', '✨', '🎀', '🌸', '🍀', '🦋', '🎵', '🌙', '🔥'];