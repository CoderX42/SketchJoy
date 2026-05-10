# 趣贴 SketchJoy - MVP H5 原型开发提示词

> 📅 版本：v1.0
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
- 设置
```

---

## 五、UI 设计要求

### 5.1 配色方案

```css
:root {
  --primary: #4A90E2;      /* 主色 */
  --primary-dark: #357ABD; /* 深主色 */
  --accent: #FF6B6B;       /* 强调色 */
  --success: #52C41A;      /* 成功色 */
  --text-primary: #1F1F1F; /* 主文本 */
  --text-secondary: #8C8C8C; /* 次要文本 */
  --bg-page: #F5F5F5;      /* 页面背景 */
  --bg-card: #FFFFFF;      /* 卡片背景 */
}
```

### 5.2 布局规范

```css
/* 间距 */
.page-padding { padding: 16px; }
.card-gap { margin-bottom: 12px; }
.section-gap { margin-bottom: 24px; }

/* 圆角 */
.radius-sm { border-radius: 8px; }
.radius-md { border-radius: 12px; }
.radius-lg { border-radius: 16px; }
.radius-full { border-radius: 9999px; }

/* 按钮 */
.btn-primary {
  background: var(--primary);
  color: white;
  padding: 12px 24px;
  border-radius: 24px;
}
```

### 5.3 组件示例

```html
<!-- 品牌模板卡片 -->
<div class="template-card selected">
  <img src="..." alt="霸王茶姬" />
  <span class="name">霸王茶姬</span>
</div>

<!-- AI 模型选择项 -->
<div class="model-item">
  <div class="model-info">
    <span class="name">通义素描</span>
    <span class="cost">消耗 1 积分</span>
  </div>
  <div class="radio"></div>
</div>

<!-- 生成结果 -->
<div class="result-card">
  <img src="generated-image" alt="生成的杯贴" />
  <div class="actions">
    <button>保存</button>
    <button>分享</button>
    <button>再生成</button>
  </div>
</div>
```

---

## 六、Mock 数据

### 6.1 品牌模板

```javascript
const BRAND_TEMPLATES = [
  { id: 'bawachaji', name: '霸王茶姬', color: '#1F1F1F', preview: '...' },
  { id: 'xicha', name: '喜茶', color: '#FF6B6B', preview: '...' },
  { id: 'chayan', name: '茶颜悦色', color: '#4A90E2', preview: '...' },
  { id: 'molnam', name: '茉莉奶白', color: '#52C41A', preview: '...' },
];
```

### 6.2 AI 模型

```javascript
const AI_MODELS = [
  { id: 'wanx', name: '通义素描', cost: 1, desc: '速度快，效果稳定', vip: 0 },
  { id: 'sd', name: 'SD 素描', cost: 2, desc: '细节丰富', vip: 0 },
  { id: 'mj', name: 'MJ 素描', cost: 5, desc: '效果最好', vip: 0 },
  { id: 'mj-pro', name: 'MJ 专业素描', cost: 8, desc: 'VIP专属', vip: 2 },
];
```

### 6.3 贴纸数据

```javascript
const STICKERS = [
  { id: 1, name: '星星', url: '...', category: '图案' },
  { id: 2, name: '爱心', url: '...', category: '图案' },
  { id: 3, name: '今日快乐', url: '...', category: '文字' },
  { id: 4, name: '限定', url: '...', category: '文字' },
];
```

### 6.4 用户数据

```javascript
const MOCK_USER = {
  points: 50,
  freeCount: 3,
  vipLevel: 0,
  vipExpireAt: null,
  totalGenerations: 12,
};
```

---

## 七、核心交互逻辑

### 7.1 AI 生成模拟

```javascript
async function generateSticker(imageUrl, modelId, templateId) {
  // 1. 显示加载状态
  showLoading('AI 正在生成中...');

  // 2. 模拟 API 调用延迟
  await delay(2000 + Math.random() * 1000);

  // 3. 返回生成的图片（使用占位图模拟）
  const result = {
    success: true,
    imageUrl: 'https://picsum.photos/400/400?random=' + Date.now(),
  };

  // 4. 更新界面
  hideLoading();
  showResult(result);

  return result;
}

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

### 9.2 体验验证

- [ ] 页面加载流畅
- [ ] 交互反馈及时
- [ ] 错误提示清晰
- [ ] 空状态引导明确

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

*提示词版本：v1.0*
*创建时间：2026-05-10*
