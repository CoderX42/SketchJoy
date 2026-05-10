# 趣贴 SketchJoy小程序 - 项目规划

> 📅 创建日期：2026-05-09
> 📌 项目状态：需求确认中
> 🔄 最后更新：2026-05-10（新增画廊功能）

---

## 🎯 产品定位

**差异化核心**：AI 素描风格生成 —— 用户上传照片，一键生成素描风杯贴，无需手动绘画

---

## 📋 功能需求整理

### 核心功能（用户端）

| 功能 | 描述 | 类型 |
|------|------|------|
| **AI 生图** | 上传照片 → AI 模型生成素描风格杯贴 | 🔴 核心 |
| **多模型选择** | 用户可选不同 AI 模型生成 | 🔴 核心 |
| **积分系统** | 免费次数限制 + 充值积分生成 | 🔴 核心 |
| **会员体系** | VIP 会员享受更多权益 | 🔴 核心 |
| **邀请得积分** | 分享邀请好友，双方得积分 | 🔴 核心 |
| **画廊功能** | 浏览/分享其他用户的杯贴作品 | 🔴 新增 |
| 品牌模板选择 | 预设多品牌杯贴尺寸/样式 | 🔴 核心 |
| 历史记录 | 查看自己生成的所有杯贴历史 | 🔴 核心 |
| 分享功能 | 分享已制作好的杯贴 | 🟡 重要 |
| 小贴纸 | 制作阶段可添加小贴纸装饰 | 🟡 重要 |
| 下载保存 | 下载高清图片到本地 | 🟡 重要 |

### 管理功能（后台）

| 功能 | 描述 |
|------|------|
| 小贴纸管理 | CRUD 贴纸素材（图片、位置、样式配置） |
| 品牌模板管理 | 添加/编辑品牌模板 |
| AI 模型配置 | 管理可用的 AI 模型、积分消耗配置 |
| 积分商品管理 | 配置积分充值套餐 |
| 会员套餐管理 | 配置会员等级和权益 |
| 邀请奖励配置 | 配置邀请奖励规则 |
| 画廊管理 | 审核用户共享的作品、管理热门推荐 | 🟡 重要 |

---

## 🔄 用户流程

```
┌─────────────────────────────────────────────────────────────┐
│                        用户流程                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1️⃣ 上传照片                                                │
│      │                                                      │
│      ▼                                                      │
│  2️⃣ 选择品牌模板（霸王茶姬/喜茶/茶颜悦色...）                 │
│      │                                                      │
│      ▼                                                      │
│  3️⃣ 选择 AI 模型                                            │
│      │    （显示各模型预览效果 + 消耗积分）                   │
│      ▼                                                      │
│  4️⃣ 一键 AI 生成素描风格                                     │
│      │    （扣除积分 or 消耗免费次数）                        │
│      ▼                                                      │
│  5️⃣ 添加小贴纸（可选）                                        │
│      │                                                      │
│      ▼                                                      │
│  6️⃣ 预览效果                                                │
│      │                                                      │
│      ▼                                                      │
│  7️⃣ 保存/分享/下载                                           │
│      │                                                      │
│      ▼                                                      │
│  8️⃣ 查看历史记录                                             │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                    画廊入口                            │ │
│  │  9️⃣ 分享到画廊 → 发布作品                              │ │
│  │  10️⃣ 浏览画廊 → 点赞/评论/收藏                         │ │
│  │  11️⃣ 抄作业 → 使用他人作品模板                         │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 画廊功能设计

### 功能概述

**画廊（Gallery）** 是一个社区模块，用户可以浏览、分享、点赞、评论其他用户的杯贴作品。

### 核心功能

| 功能 | 说明 | 优先级 |
|------|------|--------|
| 浏览画廊 | 瀑布流展示所有公开作品 | 🔴 核心 |
| 发布作品 | 将自己的杯贴分享到画廊 | 🔴 核心 |
| 点赞 | 对喜欢的作品点赞 | 🔴 核心 |
| 评论 | 对作品发表评论 | 🟡 重要 |
| 收藏 | 收藏喜欢的作品到个人收藏夹 | 🟡 重要 |
| 搜索 | 按关键词/品牌/标签搜索作品 | 🟡 重要 |
| 抄作业 | 一键复制他人作品样式重新生成 | 🟡 重要 |
| 排行榜 | 按点赞/浏览量排序展示 | 🟡 重要 |

### 画廊页面结构

```
┌────────────────────────────────────┐
│  画廊              🔍搜索  📸发布  │  ← 导航栏
├────────────────────────────────────┤
│                                    │
│  [热门] [最新] [关注] [品牌筛选▼]  │  ← 分类标签
│                                    │
│  ┌──────────┐  ┌──────────┐        │
│  │          │  │          │        │
│  │  作品1   │  │  作品2   │        │
│  │  ❤️ 128  │  │  ❤️ 256  │        │
│  └──────────┘  └──────────┘        │
│  ┌──────────┐  ┌──────────┐        │
│  │          │  │          │        │
│  │  作品3   │  │  作品4   │        │
│  │  ❤️ 89   │  │  ❤️ 312  │        │
│  └──────────┘  └──────────┘        │
│                                    │
│  ... 更多作品 ...                   │
│                                    │
├────────────────────────────────────┤
│  🏠  首页  ✨ 制作  📋 画廊  👤 我的 │  ← TabBar
└────────────────────────────────────┘
```

### 发布作品流程

```
1️⃣ 在制作页完成杯贴制作
2️⃣ 点击"分享到画廊"按钮
3️⃣ 填写作品信息：
   - 作品标题（选填，默认使用品牌名+时间）
   - 作品描述（选填，最多100字）
   - 标签选择（可选：#情侣 #闺蜜 #宠物 #风景...）
4️⃣ 确认发布
5️⃣ 显示发布成功，可分享到微信
```

### 作品详情页

```
┌────────────────────────────────────┐
│  ←  返回              更多菜单 ▼   │
├────────────────────────────────────┤
│                                    │
│  ┌──────────────────────────────┐  │
│  │                              │  │
│  │       作品大图展示            │  │
│  │      （可点击放大）           │  │
│  │                              │  │
│  └──────────────────────────────┘  │
│                                    │
│  👤 用户头像   用户昵称           │
│  📅 2024-01-15 发布               │
│                                    │
│  作品描述文字...                    │
│                                    │
│  #情侣 #浪漫 #奶茶                 │
│                                    │
│  ❤️ 128  💬 15  ⭐ 收藏  📤 分享   │
│                                    │
├────────────────────────────────────┤
│            评论区域                 │
│  ┌──────────────────────────────┐  │
│  │ 💬 添加评论...               │  │
│  └──────────────────────────────┘  │
│                                    │
│  评论列表：                         │
│  - 用户1：太好看了！                │
│  - 用户2：求教程~                   │
│  - 用户3：已抄作业，效果很棒！      │
│                                    │
├────────────────────────────────────┤
│  🏠  首页  ✨ 制作  📋 画廊  👤 我的 │
└────────────────────────────────────┘
```

### "抄作业"功能

```
1️⃣ 在画廊看到喜欢的作品
2️⃣ 点击"抄作业"按钮
3️⃣ 系统提示："是否使用此作品的样式重新生成？"
4️⃣ 确认后跳转至制作页
5️⃣ 自动填充：
   - 相同的品牌模板
   - 相同的贴纸配置
   - 相似的 AI 模型（推荐）
6️⃣ 用户上传自己的照片替换原图
7️⃣ 生成新作品
```

### 数据模型

```sql
-- 画廊作品表
CREATE TABLE gallery_posts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  cup_sticker_id UUID REFERENCES cup_sticker_records(id),  -- 关联的杯贴记录
  title VARCHAR(64),              -- 作品标题
  description TEXT,               -- 作品描述
  tags JSONB,                     -- 标签数组
  cover_image_url TEXT,           -- 封面图
  like_count INT DEFAULT 0,       -- 点赞数
  view_count INT DEFAULT 0,       -- 浏览数
  comment_count INT DEFAULT 0,     -- 评论数
  is_hot BOOLEAN DEFAULT FALSE,   -- 是否上热门
  status VARCHAR(16) DEFAULT 'pending',  -- pending/approved/rejected
  created_at TIMESTAMP DEFAULT NOW()
);
```

```sql
-- 作品点赞表
CREATE TABLE gallery_likes (
  id UUID PRIMARY KEY,
  post_id UUID REFERENCES gallery_posts(id),
  user_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(post_id, user_id)  -- 每人只能点赞一次
);
```

```sql
-- 作品收藏表
CREATE TABLE gallery_favorites (
  id UUID PRIMARY KEY,
  post_id UUID REFERENCES gallery_posts(id),
  user_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(post_id, user_id)  -- 每人只能收藏一次
);
```

```sql
-- 作品评论表
CREATE TABLE gallery_comments (
  id UUID PRIMARY KEY,
  post_id UUID REFERENCES gallery_posts(id),
  user_id UUID REFERENCES users(id),
  content VARCHAR(256),           -- 评论内容
  parent_id UUID,                 -- 回复的评论ID
  like_count INT DEFAULT 0,        -- 评论点赞数
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 积分激励

| 行为 | 积分变化 | 说明 |
|------|----------|------|
| 发布作品 | +2 积分 | 鼓励用户分享 |
| 作品被点赞 | +1 积分 | 每被点赞一次获得 |
| 作品被"抄作业" | +3 积分 | 被他人复制使用 |
| 作品上热门 | +10 积分 | 额外奖励 |
| 每日浏览画廊 | +1 积分 | 每日首次浏览 |

### 审核机制

- 用户发布作品后默认状态为 `pending`
- 后台审核通过后状态变为 `approved` 公开显示
- 违规内容可驳回 `rejected`
- 可配置自动审核规则（如无违规词直接通过）

### 排行榜

| 排行榜 | 规则 | 展示 |
|--------|------|------|
| 点赞榜 | 按 like_count 排序 | 前 100 名 |
| 浏览榜 | 按 view_count 排序 | 前 100 名 |
| 新人榜 | 按时间排序，展示新用户 | 近期活跃 |

---

## 💰 积分系统设计

### 核心规则

| 规则 | 说明 |
|------|------|
| 免费次数 | 每日赠送 N 次免费生成（可配置，默认 3 次） |
| 重置周期 | 每日凌晨 00:00 重置 |
| 积分消耗 | 不同模型消耗不同积分 |
| 充值方式 | 用户充值积分 / 邀请获积分 / 会员赠送 |

### 积分消耗配置

| 模型 | 消耗积分 | 说明 |
|------|----------|------|
| 通义素描 | 1 积分 | 速度快，效果稳定 |
| SD 素描 | 2 积分 | 细节更丰富 |
| MJ 素描 | 5 积分 | 效果最好，创意足 |

### 积分获取途径

| 途径 | 积分 | 说明 |
|------|------|------|
| 每日免费 | 3 次/天 | 每日重置 |
| 邀请好友 | +5 积分/邀请 | 双方各得 |
| 会员开通 | 赠送大量积分 | 根据会员等级 |
| 充值购买 | 按套餐购买 | 充值积分 |

### 积分充值套餐

| 套餐 | 积分 | 价格 | 备注 |
|------|------|------|------|
| 体验包 | 10 积分 | ¥6 | 体验用 |
| 基础包 | 50 积分 | ¥28 | 月卡用户 |
| 进阶包 | 120 积分 | ¥50 | 季卡用户 |
| 畅享包 | 500 积分 | ¥180 | 年卡用户 |

### 积分相关界面

1. **积分余额展示**：顶部导航栏显示当前积分
2. **模型选择弹窗**：展示各模型效果预览 + 消耗积分
3. **余额不足提示**：积分不足时引导充值/邀请
4. **积分记录**：显示积分收支明细

---

## 👑 会员体系设计

### 会员等级

| 等级 | 名称 | 价格 | 时效 |
|------|------|------|------|
| V0 | 普通用户 | 免费 | - |
| V1 | 月卡会员 | ¥19/月 | 30 天 |
| V2 | 季卡会员 | ¥49/季 | 90 天 |
| V3 | 年卡会员 | ¥169/年 | 365 天 |

### 会员权益

| 权益 | 普通用户 | 月卡 | 季卡 | 年卡 |
|------|----------|------|------|------|
| 每日免费次数 | 3 次 | 5 次 | 8 次 | 10 次 |
| 积分赠送 | - | +30 积分 | +100 积分 | +500 积分 |
| 专属模型 | ❌ | ❌ | ✅ | ✅ |
| 专属模板 | ❌ | ❌ | ❌ | ✅ |
| 专属贴纸 | ❌ | ❌ | ✅ | ✅ |
| 优先排队 | ❌ | ✅ | ✅ | ✅ |
| 无广告 | ❌ | ❌ | ✅ | ✅ |

### 会员专属内容

```json
{
  "vip_exclusive": {
    "models": ["mj_sketch_pro", "anime_sketch"],
    "templates": ["限定圣诞款", "限定情人节款"],
    "stickers": ["VIP专属贴纸1", "VIP专属贴纸2"]
  }
}
```

### 会员购买界面要素

1. **当前等级标识**：VIP 徽章展示
2. **会员权益对比**：清晰展示各等级权益差异
3. **开通按钮**：引导购买
4. **续费提醒**：到期前 3 天提醒

---

## 🎁 邀请得积分系统

### 邀请规则

| 规则 | 配置 |
|------|------|
| 邀请奖励 | 发起人 +5 积分，被邀请人 +3 积分 |
| 每日邀请上限 | 5 人/天 |
| 提现门槛 | 100 积分可提现（¥10） |

### 邀请流程

```
┌─────────────────────────────────────────────────────────────┐
│                      邀请流程                                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1️⃣ 用户点击「邀请好友」按钮                                  │
│      │                                                      │
│      ▼                                                      │
│  2️⃣ 生成专属邀请链接/海报                                     │
│      │                                                      │
│      ▼                                                      │
│  3️⃣ 分享到微信/朋友圈                                        │
│      │                                                      │
│      ▼                                                      │
│  4️⃣ 好友点击链接下载小程序                                    │
│      │                                                      │
│      ▼                                                      │
│  5️⃣ 好友完成注册（微信授权）                                  │
│      │                                                      │
│      ▼                                                      │
│  6️⃣ 双方各获得积分                                           │
│      │                                                      │
│      ▼                                                      │
│  7️⃣ 显示邀请成功弹窗                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 邀请界面设计

1. **邀请海报**：生成带小程序码的精美海报
2. **邀请链接**：生成分享链接
3. **邀请记录**：显示已邀请好友列表和获得积分
4. **排行榜**：邀请排行榜（可上榜获取额外奖励）

### 邀请数据追踪

```sql
-- 邀请关系表
CREATE TABLE invite_records (
  id UUID PRIMARY KEY,
  inviter_id UUID REFERENCES users(id),      -- 邀请人
  invitee_id UUID REFERENCES users(id),      -- 被邀请人
  invite_code VARCHAR(32),                   -- 邀请码
  reward_sent BOOLEAN DEFAULT FALSE,         -- 奖励是否已发放
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🎨 小贴纸系统设计

### 用户端

- 在杯贴制作页面，贴纸以**可拖拽的图标**形式展示
- 用户点击添加到杯贴上
- 支持缩放、旋转、删除
- VIP 会员可使用专属贴纸

### 后台管理

```markdown
贴纸配置字段：
- id: 唯一标识
- name: 贴纸名称
- image_url: 贴纸图片地址
- category: 分类（节日/文字/图案/VIP...）
- vip_level: 需要几级会员（0 为免费）
- position: 默认位置
- scale: 默认缩放比例
- is_active: 是否启用
- created_at: 创建时间
```

### 贴纸示例

| 分类 | 示例 | 权限 |
|------|------|------|
| 节日 | 🎄 圣诞袜、🧧 红包 | 免费 |
| 文字 | "今日快乐"、"限定" | 免费 |
| 图案 | ⭐ 星星、💖 爱心、🌸 花朵 | 免费 |
| VIP | "尊贵专属"、豪华装饰 | V2+ |

---

## 🤖 AI 模型配置

### 支持的模型

```json
{
  "models": [
    {
      "id": "wanx_sketch",
      "name": "通义素描",
      "provider": "aliyun",
      "cost": 1,
      "vip_level": 0,
      "description": "速度快，效果稳定",
      "preview_image": "https://...",
      "is_active": true
    },
    {
      "id": "sd_sketch",
      "name": "SD 素描",
      "provider": "stability",
      "cost": 2,
      "vip_level": 0,
      "description": "细节丰富，可控性强",
      "preview_image": "https://...",
      "is_active": true
    },
    {
      "id": "mj_sketch",
      "name": "MJ 素描",
      "provider": "midjourney",
      "cost": 5,
      "vip_level": 0,
      "description": "效果最好，创意丰富",
      "preview_image": "https://...",
      "is_active": true
    },
    {
      "id": "mj_sketch_pro",
      "name": "MJ 专业素描",
      "provider": "midjourney",
      "cost": 8,
      "vip_level": 2,
      "description": "VIP专属，效果顶级",
      "preview_image": "https://...",
      "is_active": true
    }
  ]
}
```

---

## 📐 技术实现方案

### 技术栈选型

```
┌─────────────────────────────────────────────────────────────┐
│                      技术架构                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │  微信小程序 │    │  PC管理后台  │    │   第三方    │     │
│  │  (用户端)   │    │  (运营端)   │    │  (AI服务)   │     │
│  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘     │
│         │                   │                   │            │
│         └───────────────────┼───────────────────┘            │
│                             │                                │
│                    ┌────────▼────────┐                       │
│                    │   NestJS 后端   │                       │
│                    │   (API 服务)    │                       │
│                    └────────┬────────┘                       │
│                             │                                │
│         ┌───────────────────┼───────────────────┐            │
│         │                   │                   │            │
│  ┌──────▼──────┐    ┌──────▼──────┐    ┌──────▼──────┐     │
│  │   MySQL     │    │   Redis     │    │    OSS      │     │
│  │  (数据存储)  │    │  (缓存/队列) │    │  (文件存储)  │     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 前端技术栈

#### PC 管理后台（运营端）

| 技术 | 说明 |
|------|------|
| **Vue 3** | 渐进式前端框架，Composition API |
| **Pinia** | 轻量级状态管理 |
| **Vue Router** | 路由管理 |
| **Vite** | 新一代构建工具，快速热更新 |
| **Element Plus** | 企业级 UI 组件库 |
| **Axios** | HTTP 请求库 |
| **Tailwind CSS** | 原子化 CSS 框架 |

#### 微信小程序（用户端）

| 技术 | 说明 |
|------|------|
| **原生微信小程序** | 微信原生框架 |
| **Vant Weapp** | 有赞轻量级 UI 组件库 |
| **Pinia** | 小程序状态管理 |
| **Fabric.js** | Canvas 图片编辑 |

### 后端技术栈

| 技术 | 说明 |
|------|------|
| **NestJS 10** | 企业级 Node.js 框架 |
| **TypeScript** | 类型安全 |
| **MySQL** | 关系型数据库 |
| **Redis** | 缓存 + 消息队列 + Session |
| **JWT** | 用户认证 |
| **Passport** | 身份认证中间件 |
| **RBAC** | 基于角色的权限控制 |
| **Swagger** | API 文档自动化 |

### 第三方服务

| 服务 | 说明 |
|------|------|
| **OSS** | 阿里云对象存储（贴纸/杯贴图片） |
| **通义万相** | 阿里云 AI 生图 |
| **Stable Diffusion** | 开源 AI 生图 |
| **Midjourney API** | 高质量 AI 生图 |

### 核心模块技术方案

| 模块 | 技术方案 |
|------|----------|
| 图片上传 | 阿里云 OSS 前端直传 |
| AI 素描生成 | 通义万相 API / Stable Diffusion |
| Canvas 编辑 | Fabric.js |
| 历史记录 | MySQL 数据库存储 + 分页查询 |
| 分享 | 生成分享图片 + 链接 |
| 积分系统 | Redis 缓存余额 + MySQL 持久化 |
| 会员系统 | JWT + RBAC 权限校验 |
| 邀请系统 | Redis 计数器 + MySQL 关系链 |
| 定时任务 | Redis + NestJS Schedule |
| 会员系统 | 等级判断 + 权益校验 |
| 邀请系统 | 邀请码 + 关系链追踪 |

---

## 📊 数据模型设计

### 1. 用户表

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  openid VARCHAR(64),              -- 微信 openid
  nickname VARCHAR(64),
  avatar_url TEXT,
  points INT DEFAULT 0,           -- 当前积分余额
  vip_level INT DEFAULT 0,        -- VIP 等级：0普通/1月卡/2季卡/3年卡
  vip_expire_at TIMESTAMP,        -- VIP 到期时间
  free_remain INT DEFAULT 3,     -- 今日剩余免费次数
  free_reset_at DATE,            -- 免费次数重置日期
  invite_code VARCHAR(32),       -- 专属邀请码
  total_invites INT DEFAULT 0,   -- 总邀请人数
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 2. 用户积分记录

```sql
CREATE TABLE point_records (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  type VARCHAR(16),               -- 'earn' / 'consume'
  amount INT,
  source VARCHAR(32),            -- 'daily_free' / 'purchase' / 'ai_generate' / 'invite' / 'vip_gift'
  model_id VARCHAR(32),          -- AI 模型 ID
  invitee_id UUID,               -- 被邀请人 ID（邀请来源时）
  order_id VARCHAR(64),           -- 关联订单
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3. 邀请关系表

```sql
CREATE TABLE invite_records (
  id UUID PRIMARY KEY,
  inviter_id UUID REFERENCES users(id),      -- 邀请人
  invitee_id UUID REFERENCES users(id),      -- 被邀请人
  invite_code VARCHAR(32),                   -- 使用的邀请码
  inviter_reward INT DEFAULT 5,              -- 邀请人奖励积分
  invitee_reward INT DEFAULT 3,             -- 被邀请人奖励积分
  reward_sent BOOLEAN DEFAULT FALSE,         -- 奖励是否已发放
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. AI 模型配置

```sql
CREATE TABLE ai_models (
  id VARCHAR(32) PRIMARY KEY,
  name VARCHAR(64),
  provider VARCHAR(32),
  cost INT,                      -- 消耗积分
  vip_level INT DEFAULT 0,       -- 需要的 VIP 等级
  description TEXT,
  preview_image TEXT,
  api_config JSONB,              -- API 配置（密钥等）
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INT DEFAULT 0
);
```

### 5. 积分商品

```sql
CREATE TABLE point_packages (
  id UUID PRIMARY KEY,
  name VARCHAR(64),
  points INT,
  price DECIMAL(10,2),
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INT DEFAULT 0
);
```

### 6. 会员套餐

```sql
CREATE TABLE vip_packages (
  id INT PRIMARY KEY,
  name VARCHAR(64),              -- '月卡' / '季卡' / '年卡'
  level INT,                     -- 1/2/3
  price DECIMAL(10,2),
  duration_days INT,             -- 有效期天数
  gift_points INT,               -- 赠送积分
  daily_free_count INT,          -- 每日免费次数
  exclusive_models JSONB,        -- 专属模型
  exclusive_templates JSONB,     -- 专属模板
  exclusive_stickers JSONB,      -- 专属贴纸
  is_active BOOLEAN DEFAULT TRUE
);
```

### 7. 杯贴生成记录

```sql
CREATE TABLE cup_sticker_records (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  original_image_url TEXT,
  generated_image_url TEXT,
  model_id VARCHAR(32),
  brand_template_id VARCHAR(32),
  stickers JSONB,
  share_token VARCHAR(64),
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP
);
```

### 8. 品牌模板

```sql
CREATE TABLE brand_templates (
  id VARCHAR(32) PRIMARY KEY,
  brand_name VARCHAR(64),
  template_name VARCHAR(64),
  width INT,
  height INT,
  shape VARCHAR(16),
  vip_level INT DEFAULT 0,        -- 需要的 VIP 等级
  preview_url TEXT,
  is_active BOOLEAN DEFAULT TRUE
);
```

### 9. 贴纸配置

```sql
CREATE TABLE stickers (
  id UUID PRIMARY KEY,
  name VARCHAR(64),
  image_url TEXT,
  category VARCHAR(32),
  vip_level INT DEFAULT 0,
  default_scale DECIMAL(4,2),
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INT DEFAULT 0
);
```

---

## 📋 待办事项

- [ ] 确定 AI 生图服务商（通义万相 / SD / Midjourney）
- [ ] 设计用户界面原型
- [ ] 评估各 AI API 成本
- [ ] 确定积分定价策略
- [ ] 确定会员定价策略
- [ ] 设计充值支付流程
- [ ] 贴纸素材准备
- [ ] 品牌模板尺寸确认

---

## 💰 盈利模式

| 模式 | 说明 | 占比预估 |
|------|------|----------|
| 积分充值 | 用户充值积分使用 AI | 40% |
| 会员订阅 | 月/年会员 + 赠送积分 | 35% |
| 邀请裂变 | 邀请得积分（后期可变现） | 10% |
| 品牌合作 | 品牌付费投放专属模板 | 10% |
| 广告 | 免费用户看广告 | 5% |

---

## 🔗 相关链接

- 视频1：https://v.douyin.com/UVgsm1LET10/
- 视频2：https://v.douyin.com/MG81d6Ahlx4/

---

*最后更新：2026-05-09*
