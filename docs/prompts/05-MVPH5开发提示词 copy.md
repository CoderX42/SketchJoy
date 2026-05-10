# 趣贴 SketchJoy - MVP H5 原型开发提示词

> 📅 版本：v1.1
> 📌 目的：快速验证产品需求（MVP）
> 🎯 技术：单页 HTML + 内联 CSS/JS，无构建工具

---

## 一、项目背景

**趣贴 SketchJoy** 是一款 AI 素描风格奶茶杯贴制作工具。用户上传照片，选择品牌模板，一键生成素描风杯贴。

**验证目标**：
1. 用户是否愿意使用这个工具
2. AI 生成效果是否满足用户需求
3. 品牌模板和模型选择是否合理
4. 核心流程是否顺畅

---

## 二、技术方案

### 2.1 架构选择

```
方案 A：纯静态 HTML（推荐 MVP 验证）
├── 单文件 index.html
├── 内联 CSS/JS
├── 模拟数据（无需后端）
└── 适用：快速上线、人工验证

方案 B：前端 + 模拟后端
├── HTML + Tailwind CDN
├── JS 模拟 API 调用
├── localStorage 存储数据
└── 适用：需要真实交互体验

方案 C：前端 + JSON Server
├── Vue/React + Vite
├── JSON Server 提供 Mock API
├── 模拟后端完整流程
└── 适用：完整功能验证
```

### 2.2 推荐方案（单文件 HTML）

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>趣贴 SketchJoy - AI 素描杯贴</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Fabric.js CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js"></script>
</head>
<body>
  <!-- 页面内容 -->
  <script>
    // 业务逻辑
  </script>
</body>
</html>
```

---

## 三、页面结构

```
┌────────────────────────────────────┐
│  Header (Logo + 积分显示)           │
├────────────────────────────────────┤
│                                    │
│  Tab 切换                           │
│  [首页] [制作] [历史] [我的]        │
│                                    │
├────────────────────────────────────┤
│                                    │
│  主内容区                           │
│  (根据 Tab 显示不同内容)            │
│                                    │
├────────────────────────────────────┤
│  底部固定操作栏                     │
│  (根据页面状态变化)                 │
└────────────────────────────────────┘
```

---

## 四、功能模块清单

### 4.1 首页

```javascript
// 功能点
- 品牌模板展示（横向滑动卡片）
- 快捷入口（开始制作、历史记录）
- 今日免费次数提示
- 邀请好友入口（可选）
```

### 4.2 制作页

```javascript
// 功能点
- 图片上传（支持拖拽/点击）
- 品牌模板选择（弹出选择器）
- AI 模型选择（展示不同模型效果预览 + 积分消耗）
- 一键生成（模拟 AI 生成，2-3 秒后显示结果）
- 贴纸添加（可选，拖拽到杯贴上）
- 预览区（实时展示当前效果）
- 保存/下载/分享
```

### 4.3 历史记录

```javascript
// 功能点
- 生成记录列表（卡片形式）
- 支持查看、删除
- 分页加载
```

### 4.4 个人中心

```javascript
// 功能点
- 用户信息（头像+昵称）
- 积分余额 + 充值入口
- 会员中心 + 开通入口
- 邀请好友
- 收藏入口
- 设置
```

### 4.5 画廊页

```javascript
// 功能点
- 分类标签（热门/最新/关注/品牌筛选）
- 瀑布流作品展示（两列）
- 作品卡片（封面 + 点赞数 + 作者头像）
- 搜索功能（关键词/品牌/标签）
- 悬浮发布按钮
- 下拉刷新/上拉加载
- 空状态设计
```

### 4.6 作品详情页

```javascript
// 功能点
- 大图预览（支持点击放大）
- 用户信息栏（头像 + 昵称 + 关注按钮）
- 互动栏（点赞 + 收藏 + 分享 + 抄作业）
- 作品信息（标题 + 描述 + 标签 + 发布时间）
- 评论列表（支持展开更多）
- 底部操作栏（下载 + 再制作）
```

### 4.7 发布作品页

```javascript
// 功能点
- 作品预览图（展示当前杯贴）
- 标题输入框（限制30字，placeholder：给作品取个名字）
- 描述输入框（限制200字，placeholder：分享你的创作故事）
- 标签选择器（预设标签 + 自定义标签，最多选5个）
- 隐私设置（公开/仅自己可见）
- 发布按钮（显示积分奖励提示：发布成功+2积分）
- 发布成功弹窗（可分享到微信）
```

### 4.8 收藏页

```javascript
// 功能点
- 收藏作品列表（网格布局）
- 取消收藏功能
- 空状态设计（引导去画廊）
```

---

## 五、页面结构

```
┌────────────────────────────────────┐
│  Header (Logo + 积分显示)           │
├────────────────────────────────────┤
│                                    │
│  Tab 切换                           │
│  [首页] [制作] [画廊] [历史] [我的] │
│                                    │
├────────────────────────────────────┤
│                                    │
│  主内容区                           │
│  (根据 Tab 显示不同内容)            │
│                                    │
├────────────────────────────────────┤
│  底部固定操作栏                     │
│  (根据页面状态变化)                 │
└────────────────────────────────────┘
```

---

## 六、画廊 Mock 数据

```javascript
// 画廊作品
const GALLERY_POSTS = [
  {
    id: 'p1',
    userId: 'u1',
    userNickname: '小明',
    userAvatar: '...',
    coverImage: '...',
    title: '今日份快乐',
    description: '今天喝了霸王茶姬，开心！',
    tags: ['奶茶', '日常'],
    likeCount: 128,
    commentCount: 12,
    viewCount: 1024,
    createdAt: '2026-05-10 10:00',
    brand: 'bawachaji',
  },
  // ...更多作品
];

// 预设标签
const PRESET_TAGS = [
  '奶茶', '日常', '打卡', '限定', '情侣',
  '闺蜜', '生日', '节日', '可爱', '搞怪',
];

// 收藏列表
const FAVORITES = [
  { id: 'p2', coverImage: '...', title: '...', userNickname: '...' },
  // ...
];
```

---

## 七、画廊交互逻辑

### 7.1 点赞功能

```javascript
function toggleLike(postId) {
  const post = GALLERY_POSTS.find(p => p.id === postId);
  if (post.isLiked) {
    post.likeCount--;
    post.isLiked = false;
  } else {
    post.likeCount++;
    post.isLiked = true;
  }
  saveGalleryData();
  updateUI();
}
```

### 7.2 收藏功能

```javascript
function toggleFavorite(postId) {
  const idx = FAVORITES.findIndex(f => f.id === postId);
  if (idx >= 0) {
    FAVORITES.splice(idx, 1);
    showToast('已取消收藏');
  } else {
    const post = GALLERY_POSTS.find(p => p.id === postId);
    FAVORITES.push(post);
    showToast('收藏成功');
  }
  saveFavoritesData();
  updateUI();
}
```

### 7.3 抄作业功能

```javascript
function copyHomework(postId) {
  const post = GALLERY_POSTS.find(p => p.id === postId);
  // 复制作品参数，跳转到制作页
  setSessionStorage('homework_params', {
    templateId: post.templateId,
    modelId: post.modelId,
    stickers: post.stickers,
  });
  navigateToTab('create');
  showToast('已复制参数，开始制作！');
}
```

### 7.4 发布作品

```javascript
async function publishPost(postData) {
  showLoading('发布中...');
  await delay(1000);

  const newPost = {
    id: 'p' + Date.now(),
    ...postData,
    likeCount: 0,
    commentCount: 0,
    viewCount: 0,
    createdAt: new Date().toLocaleString(),
  };

  GALLERY_POSTS.unshift(newPost);
  saveGalleryData();

  // 增加积分
  updatePoints(2);
  savePointRecord({ type: 'earn', amount: 2, source: 'gallery_publish' });

  hideLoading();
  showSuccessModal('发布成功！+2积分');
}
```

### 7.5 画廊数据存储

```javascript
// 存储画廊数据
function saveGalleryData() {
  localStorage.setItem('sketchjoy_gallery', JSON.stringify(GALLERY_POSTS));
}

function loadGalleryData() {
  const data = localStorage.getItem('sketchjoy_gallery');
  return data ? JSON.parse(data) : GALLERY_POSTS;
}

// 存储收藏
function saveFavoritesData() {
  localStorage.setItem('sketchjoy_favorites', JSON.stringify(FAVORITES));
}

function loadFavoritesData() {
  const data = localStorage.getItem('sketchjoy_favorites');
  return data ? JSON.parse(data) : [];
}
```

---

## 八、画廊 UI 组件

### 8.1 作品卡片

```html
<div class="gallery-card">
  <img class="cover" src="..." alt="作品封面" />
  <div class="info">
    <div class="user">
      <img class="avatar" src="..." alt="头像" />
      <span class="name">用户名</span>
    </div>
    <div class="stats">
      <span class="like">❤️ 128</span>
      <span class="view">👁 1.2k</span>
    </div>
  </div>
</div>
```

### 8.2 作品详情弹窗

```html
<div class="post-modal">
  <img class="main-image" src="..." alt="作品" />
  <div class="action-bar">
    <button class="like-btn">❤️</button>
    <button class="favorite-btn">⭐</button>
    <button class="share-btn">📤</button>
    <button class="copy-btn">📋 抄作业</button>
  </div>
</div>
```

### 8.3 发布表单

```html
<div class="publish-form">
  <input class="title-input" placeholder="给作品取个名字" maxlength="30" />
  <textarea class="desc-input" placeholder="分享你的创作故事" maxlength="200"></textarea>
  <div class="tags-selector">
    <span class="tag selected">奶茶</span>
    <span class="tag">日常</span>
    <span class="tag">打卡</span>
  </div>
  <button class="publish-btn">发布作品（+2积分）</button>
</div>
```

---

## 九、UI 设计要求

// 辅助函数
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

### 7.2 积分扣减逻辑

```javascript
function deductPoints(user, modelId) {
  const model = AI_MODELS.find(m => m.id === modelId);
  const cost = model.cost;

  if (user.points < cost && user.freeCount <= 0) {
    showToast('积分不足，请充值');
    return false;
  }

  if (user.freeCount > 0) {
    user.freeCount--;
  } else {
    user.points -= cost;
  }

  updateUI();
  return true;
}
```

### 7.3 贴纸拖拽（Fabric.js）

```javascript
function initCanvas() {
  const canvas = new fabric.Canvas('cup-canvas');

  // 添加背景模板
  fabric.Image.fromURL(templatePreview, (img) => {
    canvas.add(img);
  });

  // 添加用户图片
  fabric.Image.fromURL(userImage, (img) => {
    img.scaleToWidth(200);
    canvas.add(img);
  });

  return canvas;
}

function addSticker(stickerUrl) {
  fabric.Image.fromURL(stickerUrl, (img) => {
    img.scaleToWidth(50);
    canvas.add(img);
    canvas.setActiveObject(img);
  });
}
```

---

## 八、本地存储

```javascript
// 存储用户数据
function saveUserData(user) {
  localStorage.setItem('sketchjoy_user', JSON.stringify(user));
}

function loadUserData() {
  const data = localStorage.getItem('sketchjoy_user');
  return data ? JSON.parse(data) : MOCK_USER;
}

// 存储生成记录
function saveHistory(record) {
  const history = JSON.parse(localStorage.getItem('sketchjoy_history') || '[]');
  history.unshift(record);
  localStorage.setItem('sketchjoy_history', JSON.stringify(history.slice(0, 100)));
}

// 存储积分记录
function savePointRecord(record) {
  const records = JSON.parse(localStorage.getItem('sketchjoy_points') || '[]');
  records.unshift(record);
  localStorage.setItem('sketchjoy_points', JSON.stringify(records));
}
```

---

## 九、验证清单

### 9.1 功能验证

- [ ] 品牌模板选择正常
- [ ] 图片上传功能正常
- [ ] AI 模型切换正常
- [ ] 积分扣减正常
- [ ] 生成结果展示正常
- [ ] 历史记录保存正常
- [ ] 贴纸拖拽正常
- [ ] 保存/下载功能正常
- [ ] **画廊作品浏览正常**
- [ ] **点赞/收藏功能正常**
- [ ] **发布作品功能正常（含积分奖励）**
- [ ] **抄作业功能正常**
- [ ] **收藏列表显示正常**

### 9.2 体验验证

- [ ] 页面加载流畅
- [ ] 交互反馈及时
- [ ] 错误提示清晰
- [ ] 空状态引导明确
- [ ] 画廊瀑布流布局正常

### 9.3 设备验证

- [ ] iOS Safari 正常
- [ ] Android Chrome 正常
- [ ] PC 浏览器正常
- [ ] 响应式布局正常

---

## 十、部署方式

### 10.1 Vercel 部署（推荐）

```bash
# 1. 创建 vercel.json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}

# 2. 部署命令
vercel --prod
```

### 10.2 GitHub Pages 部署

```bash
# 1. 推送到 GitHub
git init
git add .
git commit -m "MVP H5"
git remote add origin https://github.com/username/sketchjoy.git
git push -u origin main

# 2. 在 GitHub Settings 开启 Pages
# 3. 等待部署完成
```

### 10.3 临时预览

```bash
# 使用 npx serve
npx serve .

# 或使用 http-server
npx http-server -p 8080
```

---

## 十一、后续迭代

MVP 验证通过后，可根据用户反馈：

1. **功能优化**：调整模型效果、优化交互体验
2. **技术升级**：迁移到小程序/后端架构
3. **运营策略**：调整积分/会员定价

---

*提示词版本：v1.1*
*更新时间：2026-05-10*
