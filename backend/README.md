# 趣贴 SketchJoy 后端

基于 NestJS 10 + TypeScript 的后端 API 服务

## 技术栈

- **框架**: NestJS 10 + TypeScript
- **数据库**: MySQL + TypeORM
- **缓存**: Redis + ioredis
- **认证**: JWT + Passport
- **文档**: Swagger (访问 /api/docs)
- **AI 服务**: 通义万相 (百炼 API)
- **存储**: 阿里云 OSS

## 项目结构

```
src/
├── common/           # 公共模块
│   ├── decorators/   # 自定义装饰器
│   ├── filters/      # 异常过滤器
│   ├── guards/       # 守卫
│   ├── interceptors/ # 拦截器
│   ├── services/     # 公共服务
│   └── utils/        # 工具函数
├── config/           # 配置文件
├── entities/         # TypeORM 实体
├── modules/          # 功能模块
│   ├── auth/         # 认证模块
│   ├── user/         # 用户模块
│   ├── points/       # 积分模块
│   ├── vip/          # 会员模块
│   ├── invite/       # 邀请模块
│   ├── ai-model/     # AI 模型配置
│   ├── sticker/       # 贴纸配置
│   ├── template/      # 品牌模板
│   ├── cup-sticker/   # 杯贴生成
│   ├── gallery/       # 画廊社区
│   ├── order/         # 订单模块
│   └── oss/           # 文件存储
└── app.module.ts
```

## 环境配置

复制 `.env.example` 为 `.env` 并配置：

```bash
cp .env.example .env
```

主要配置项：
- `DB_*` - MySQL 数据库
- `REDIS_*` - Redis 配置
- `JWT_SECRET` - JWT 密钥
- `WECHAT_*` - 微信小程序配置
- `OSS_*` - 阿里云 OSS
- `DASHSCOPE_API_KEY` - 通义万相 API

## 常用命令

```bash
# 安装依赖
npm install

# 开发模式
npm run start:dev

# 构建
npm run build

# 生产运行
npm run start:prod

# 运行测试
npm run test

# 生成模块
nest g resource modules/{name}
```

## API 文档

启动后访问: http://localhost:3000/api/docs

## 模块说明

| 模块 | 路径 | 说明 |
|------|------|------|
| 认证 | /api/v1/auth | 微信登录 |
| 用户 | /api/v1/users | 用户管理 |
| 积分 | /api/v1/points | 积分记录 |
| 会员 | /api/v1/vip | VIP 购买 |
| 邀请 | /api/v1/invite | 邀请裂变 |
| AI模型 | /api/v1/ai-models | 模型配置 |
| 贴纸 | /api/v1/stickers | 贴纸配置 |
| 模板 | /api/v1/templates | 品牌模板 |
| 杯贴 | /api/v1/cup-sticker | 杯贴生成 |
| 画廊 | /api/v1/gallery | 画廊社区 |
| 订单 | /api/v1/orders | 订单管理 |
| OSS | /api/v1/oss | 文件上传 |