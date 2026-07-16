# 前后端分离互动课堂（L07）

> 熊布朗的 Vibe Coding 实践营 · L07 配套互动 demo（Kimi K3 制作）

一个可交互的 Web 课堂，用「前厅与后厨」的比喻，让不懂代码的人也能理解前后端分离。

**核心理念：计算机科学的核心是抽象，也叫解耦。** 8 个渐进式阶段，每个阶段解决一个耦合问题：

① 全部混在一起 → ② 数据分离 → ③ 数据独立 → ④ 加入后端 → ⑤ 加入数据库 → ⑥ 加入 AI → ⑦ React 组件化 → ⑧ 技术选型

## 在线体验

🌐 https://vibe-coding-demo-07.deeptoai.workers.dev

## 功能

- **8 个渐进式阶段**：从 HTML+CSS+JS 混在一个文件，到 React + 后端 + 数据库全栈
- **像素风场景**：前厅（浏览器）/ 后厨（服务器）可视化交互
- **代码查看**：每个阶段可切换查看对应的 HTML / CSS / JS 代码
- **无代码考察任务**：耦合痛点、数据丢失、API 边界、AI Key 安全
- **理论手册**：每阶段绑定「给 Vibe Coder 的提醒」
- **作业系统**：React+Vite+Hono+D1，3 次提示词挑战
- **匿名 session**：每个学生有独立进度

## 技术栈

- 前端：原生 HTML/CSS/JS（像素风）+ GSAP + canvas-confetti
- 后端：Cloudflare Workers
- 数据库：Cloudflare D1（线上 SQLite）

## 本地运行

```bash
# 前端
npm install
npm run dev
# 打开 http://localhost:5173

# 后端（可选，本地演示模式不启动也能玩）
npm run dev:worker
```

## 部署到 Cloudflare

```bash
# 创建 D1 数据库
npx wrangler d1 create frontend-backend-demo

# 把返回的 database_id 填到 wrangler.toml

# 初始化表
npx wrangler d1 execute frontend-backend-demo --file=./schema.sql

# 部署
npm run deploy
```

---

## 关于 Vibe Coding 实践营

**熊布朗带的 10 人小班 ｜ 3 周 9 节实操**

不教理论。九节课就做一个东西：你自己的资料站，从玩具做到能上线的产品。

### 每节课让它长大一点

- **L01** 做个玩具：装好 TRAE，用 Three.js 做第一个小游戏
- **L02** 写 PRD：跟 AI 说清楚要什么，把壳子搭出来
- **L03** 部署上线：别人能打开你的网址，代码推到 GitHub
- **L04** 接 API：数据自动来，不用自己抄
- **L05** 接数据库：数据存得住，刷新不丢
- **L06** 加 AI：让它变聪明，会生成、会推荐
- **L07** 看架构：前后端分工，让 AI 不再改 A 坏 B ← **就是这个 demo**
- **L08** 做物料：用 AI 做宣传图，对外发布
- **L09** 路演：说清楚你做了个什么

### 扫码报名

![报名微信二维码](public/qr-code.jpg)

扫描二维码，添加微信咨询报名。

---

🐻 [熊布朗出品](https://x.com/Stephen4171127) · Vibe Coding 实践营 · 让每个不懂代码的人都能理解技术的本质
