# 🎨 趣贴 SketchJoy

*一键素描，趣享杯贴*

[![Stars](https://img.shields.io/github/stars/CoderX42/sketchjoy?style=social)](https://github.com/CoderX42/sketchjoy)
[![Forks](https://img.shields.io/github/forks/CoderX42/sketchjoy?style=social)](https://github.com/CoderX42/sketchjoy)

**一款基于 AI 技术的奶茶杯贴个性化制作小程序**

上传照片，一键生成素描风格杯贴，支持多品牌模板、会员体系、邀请裂变

***

## 🎯 产品简介

**趣贴 SketchJoy** 是一款基于 AI 技术的奶茶杯贴个性化制作工具。用户上传任意照片，即可一键生成素描风格的奶茶杯贴，支持霸王茶姬、喜茶、茶颜悦色等多个品牌模板。

### 核心亮点

✨ **AI 智能生成** - 多种 AI 模型可选，一键生成素描风格杯贴

🎨 **多品牌模板** - 支持霸王茶姬、喜茶、茶颜悦色等主流品牌

🎁 **小贴纸装饰** - 丰富的贴纸素材，让杯贴更个性化

💰 **会员体系** - 月卡/季卡/年卡，专享更多权益

🎉 **邀请裂变** - 邀请好友，双方各得积分

***

## ✨ 功能特性

### 用户端功能

| 功能       | 说明             |
| -------- | -------------- |
| 🔐 微信登录  | 一键授权，快速开始      |
| 📸 图片上传  | 支持拍照和相册选择      |
| 🤖 AI 生成 | 多模型选择，一键生成素描杯贴 |
| 🏷️ 品牌模板 | 多种奶茶品牌模板可选     |
| 🖌️ 贴纸装饰 | 添加贴纸，让杯贴更独特    |
| 📋 历史记录  | 查看所有生成记录       |
| 📤 分享下载  | 一键分享给好友或保存到相册  |
| 💎 积分系统  | 免费次数 + 充值积分    |
| 👑 会员体系  | 月卡/季卡/年卡，专属权益  |
| 🎁 邀请得积分 | 邀请好友，双方各得积分    |

### 管理后台功能

| 功能       | 说明             |
| -------- | -------------- |
| 📊 数据看板  | 核心数据统计和趋势分析    |
| 👥 用户管理  | 用户列表、积分调整、状态管理 |
| 🖼️ 贴纸管理 | 贴纸素材的增删改查      |
| 📋 模板管理  | 品牌模板配置管理       |
| 🤖 模型配置  | AI 模型参数和积分消耗配置 |
| 💰 商品管理  | 积分套餐和会员套餐配置    |
| 📦 订单管理  | 积分充值和会员订单查询    |
| 🔔 邀请配置  | 邀请奖励规则配置       |

***

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- MySQL >= 8.0
- Redis >= 6.0
- pnpm >= 8.0

### 1. 克隆项目

```bash
git clone https://github.com/CoderX42/sketchjoy.git
cd sketchjoy
```

### 2. 安装依赖

```bash
# 安装后端依赖
cd backend && pnpm install

# 安装管理后台依赖
cd ../admin && pnpm install

# 安装小程序依赖
cd ../miniprogram && pnpm install
```

### 3. 配置环境变量

```bash
# 后端配置
cd backend
cp .env.example .env
# 编辑 .env 文件，配置数据库、Redis、OSS 等

# 管理后台配置
cd ../admin
cp .env.example .env
# 编辑 .env 文件，配置 API 地址
```

### 4. 初始化数据库

```bash
cd backend
pnpm run db:migrate
pnpm run db:seed  # 可选：初始化测试数据
```

### 5. 启动项目

```bash
# 开发模式启动后端
cd backend
pnpm run start:dev

# 新窗口启动管理后台
cd admin
pnpm run dev
```

### 6. 访问项目

- 管理后台：<http://localhost:3000>
- API 文档：<http://localhost:3000/api/docs>
- 小程序：使用微信开发者工具导入 `miniprogram` 目录

***

## 🛠️ 技术栈

### 后端

![NestJS](https://img.shields.io/badge/NestJS-E0234C?style=flat-square\&logo=nestjs\&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square\&logo=typescript\&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square\&logo=mysql\&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square\&logo=redis\&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=flat-square\&logo=jsonwebtokens\&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square\&logo=swagger\&logoColor=white)

### 前端

![Vue 3](https://img.shields.io/badge/Vue_3-4FC08D?style=flat-square\&logo=vue.js\&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square\&logo=vite\&logoColor=white)
![Element Plus](https://img.shields.io/badge/Element_Plus-409EFF?style=flat-square\&logo=element\&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square\&logo=tailwind-css\&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-FFD859?style=flat-square\&logo=pinia\&logoColor=white)

### 微信小程序

![WeChat](https://img.shields.io/badge/WeChat-07C160?style=flat-square\&logo=wechat\&logoColor=white)
![Vant Weapp](https://img.shields.io/badge/Vant_Weapp-1990FC?style=flat-square\&logo=vant\&logoColor=white)

### AI 服务

![通义万相](https://img.shields.io/badge/通义万相-4A90E2?style=flat-square)
![Stable Diffusion](https://img.shields.io/badge/Stable_Diffusion-000000?style=flat-square\&logo=stability-ai\&logoColor=white)
![Midjourney](https://img.shields.io/badge/Midjourney-000000?style=flat-square\&logo=midjourney\&logoColor=white)

***

## 📁 项目结构

```
sketchjoy/
├── backend/                 # NestJS 后端项目
│   ├── src/
│   │   ├── modules/       # 功能模块
│   │   ├── common/        # 公共模块
│   │   ├── config/        # 配置文件
│   │   └── entities/      # 数据实体
│   ├── test/              # 测试文件
│   └── package.json
│
├── admin/                  # Vue3 管理后台
│   ├── src/
│   │   ├── api/          # API 接口
│   │   ├── components/    # 组件
│   │   ├── views/        # 页面
│   │   ├── stores/       # Pinia 状态
│   │   └── router/       # 路由
│   └── package.json
│
├── miniprogram/           # 微信小程序
│   ├── src/
│   │   ├── pages/        # 页面
│   │   ├── components/    # 组件
│   │   ├── store/        # 状态
│   │   └── utils/        # 工具
│   ├── project.config.json
│   └── package.json
│
└── README.md              # 项目说明
```

***

## 📸 界面预览

### 微信小程序

|             会员中心            |              积分充值              |              作品详情              |
| :-------------------------: | :----------------------------: | :----------------------------: |
| ![首页](docs/images/home.png) | ![制作页](docs/images/create.png) | ![历史](docs/images/history.png) |

|               制作杯贴               |                首页               |              制作历史             |
| :------------------------------: | :-----------------------------: | :---------------------------: |
| ![个人中心](docs/images/profile.png) | ![充值](docs/images/recharge.png) | ![邀请](docs/images/invite.png) |

***

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建分支 (`git checkout -b feature/AmazingFeature`)
3. 提交代码 (`git commit -m 'Add some AmazingFeature'`)
4. 推送分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

***

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。

***

## 🙏 鸣谢

- [NestJS](https://nestjs.com/) - 优秀的 Node.js 框架
- [Vue](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Vant Weapp](https://vant-contrib.gitee.io/vant-weapp/) - 有赞轻量级小程序 UI 组件库
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- [通义万相](https://wanx.alibaba.com/) - 阿里云 AI 生图服务

***

<div align="center">

**如果这个项目对你有帮助，请给我一个 ⭐️**

Made with ❤️ by [CoderX42](https://github.com/CoderX42)

</div>
