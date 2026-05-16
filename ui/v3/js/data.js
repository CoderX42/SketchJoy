// ========== Data ==========
const USER = { points: 66, freeCount: 3 };
const BRANDS = ['bawachaji', 'xichai', 'chayan', 'molihua'];
const BRAND_INFO = {
  bawachaji: { name: '霸王茶姬', emoji: '🍵', color: 'from-amber-100 to-amber-50', tag: '人气最高' },
  xichai:    { name: '喜茶',     emoji: '🧋', color: 'from-green-100 to-green-50', tag: '新品推荐' },
  chayan:    { name: '茶颜悦色', emoji: '🥤', color: 'from-orange-100 to-orange-50', tag: '国风代表' },
  molihua:   { name: '茉莉奶白', emoji: '🌸', color: 'from-pink-100 to-pink-50', tag: '清新风格' },
};
const MODELS = { tongyi: 1, sd: 2, mj: 5 };
const MODEL_INFO = {
  tongyi: { name: '通义素描', cost: 1, badge: '推荐', badgeClass: 'bg-primary-fixed text-primary', desc: '速度快，效果清新' },
  sd:     { name: 'SD 素描',  cost: 2, badge: '热门', badgeClass: 'bg-tertiary-fixed text-tertiary', desc: '细节丰富，风格多样' },
  mj:     { name: 'MJ 素描',  cost: 5, badge: '高级', badgeClass: 'bg-secondary-container text-secondary', desc: '艺术感强，质量最佳' },
};

let selectedModel = 'tongyi';
let selectedBrand = null;
let currentImage = null;
let currentResultImage = null;
let canvas = null;
let favorites = [];

// Gallery Data
let galleryPosts = [
  { id: 'p1', title: '星空下的漫步', desc: '尝试了新的笔刷组合，呈现出一种轻盈浪漫的质感。', user: 'Luna Sketches', avatar: '😀', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqQmubqf59wRxaTBZ2IdShbLEySL1gRY2F3N0d0ZXfD2WuX6BCkFm2JtkkIfysdgAAKxLUvKhIA9-LNLfFFdUB0XfZtM38kIGq0NigMPlBRhgaGYf7pctJe81H9UA7hmc9o6whbxvbnH-N-HCnWsWKLkQhNwf6NTRBrgenAdMnWAuBUqxxOuzsN6CJqOGEnYrAx9M0rG1vplLQxfK2F7PwqhKdPqJQu6IMTvWv437SO_Yv4WcIirX4J0Tw74TXgJPv4B2PngWsf2SZ', likes: 128, liked: false, time: '2 小时前', tags: ['#情侣', '#浪漫', '#治愈系'] },
  { id: 'p2', title: '咖啡时光', desc: '周末的咖啡店，一杯奶茶一份甜点。', user: 'SketcherX', avatar: '🤓', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzeRWw2VC5bTzA1nb3ia7mxsfd7w2enGNS_F3thM4C_dzEL6ksPRCB1mIzLmjbkREKxVxwbfrNskicZe0AWrIZ3gChV4jiDncib7XPsMO_yDxTxheaVmh5UpkxYFPfwI0k-rNHDf1ee4O8wacDfLqRDrAR4yAs2ouNSlHmc9_Jb0-j_i1gF2v7RO-qCsvlAdmy1BB_BAyLF-1YytQQnZC3ardypv09VQLjrqYH-k2RmK-EJAdaNuqhzZTzNsPnTjVkLUNAobSAKgKr', likes: 856, liked: false, time: '5 小时前', tags: ['#奶茶', '#日常'] },
  { id: 'p3', title: '山水意境', desc: '用素描表达山水画的意境。', user: 'MiaDraws', avatar: '😊', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvxrvCo11gRLziwePa8Ef0qE0i_FfXbeZXnY8KjQRJ_gkePu4IkSphgIc95RD7T-UQtzY4A9VytjdLbcQSez-kxf2DmbH8mk3SLNa_xMSxzoerrh-rglFcRUFLvzRtUu8D2s6zzu3mSALALHy9PW9Rd-JdaRYVvBwKokyn1233k9mugcHW1rH6cH7l7oABllME_4wrpcB5S5MYyUrsKPWLo_xpgnY34wX7V5TF4KQFRzW_Wywr-pPUCMFD7POAohgum5C2yPqtWd9p', likes: 2412, liked: true, time: '1 天前', tags: ['#风景', '#国风'] },
  { id: 'p4', title: '街头时尚', desc: '街头的时尚穿搭，酷酷的。', user: 'LineMaster', avatar: '😎', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBro6-UXg-7sfmzBoingvnjfIH5xV1A7MQ0d8L4uLmlSs56s6q8i2CrlspVHBQ2GpbbO90zGq1TJt4f-R7WUHdUs2RLXlLk0y752N-8F8wNszq03wYAArCYr8IQPFtlSt0aJ_ruKiN6ic6TPmANfTmoVaS7yU4QyQZ37-Jwm7jMBsQnHHzVb427Nyb4hwJEHQZPhLQWh4rL13u1Pr58DVIJErpCitrt56UbjnOieJbzZkmfVJ11UAz8oR4rzpf6EUaIAV9xc13Bf_j7', likes: 432, liked: false, time: '2 天前', tags: ['#穿搭', '#潮流'] },
];

// History Data
let history = JSON.parse(localStorage.getItem('sketchjoy_history') || '[]');

// Loading step texts
const LOADING_STEPS = ['上传中...', '解析中...', '生成中...', '渲染中...'];

// Recharge config
const RECHARGE_PACKAGES = [
  { amount: 10, price: 10, label: '1积分 = ¥1' },
  { amount: 30, price: 28, label: '约 ¥0.93/积分' },
  { amount: 50, price: 45, label: '约 ¥0.90/积分' },
  { amount: 100, price: 80, label: '约 ¥0.80/积分', recommended: true },
];

// VIP config
const VIP_PACKAGES = [
  { type: 'month', name: '月卡', days: 30, price: 19 },
  { type: 'quarter', name: '季卡', days: 90, price: 49, recommended: true },
  { type: 'year', name: '年卡', days: 365, price: 169 },
];

// Stickers
const STICKERS = ['❤️', '⭐', '✨', '🎀', '🌸', '🍀', '🦋', '🎵', '🌙', '🔥'];