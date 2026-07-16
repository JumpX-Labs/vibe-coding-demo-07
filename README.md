# 前后端分离互动课堂

一个可交互的 Web Demo，用「前厅与后厨」的比喻，帮助学生理解前后端分离。

## 本地运行

### 前端

```bash
npm install
npm run dev
```

打开 http://localhost:5173

### 后端（Cloudflare Workers 本地模拟）

```bash
npm run dev:worker
```

打开 http://localhost:8787

## 部署到 Cloudflare

1. 创建 D1 数据库：

```bash
wrangler d1 create frontend-backend-demo
```

2. 把返回的 `database_id` 填到 `wrangler.toml`。

3. 初始化表：

```bash
wrangler d1 execute frontend-backend-demo --file=./schema.sql
```

4. 部署：

```bash
npm run deploy
```

## 功能

- 匿名 session：每个学生有独立进度
- 渐进式阶段：从静态页面到 React 全栈
- 无代码考察任务：加载流程、数据丢失、功能归属、Key 泄露
- 像素风 UI：前厅 / 后厨卡通场景
