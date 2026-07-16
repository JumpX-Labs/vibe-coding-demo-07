// 前后端分离互动课堂
// 阶段 1-3：本地文件模式（没有后端）
// 阶段 4-7：前后端模式（有后端服务器）

const API_BASE = "";

let sessionId = null;
let currentStage = 1;
let cafes = [];
let serverOnline = false;

// 阶段定义
const stages = [
  { id: 1, name: "① 全部混在一起", desc: "HTML+CSS+JS 在一个文件", mode: "local" },
  { id: 2, name: "② 数据分离", desc: "数据从 HTML 解耦到 JS", mode: "local" },
  { id: 3, name: "③ 数据独立", desc: "数据从 JS 解耦到 JSON 文件", mode: "local" },
  { id: 4, name: "④ 加入后端", desc: "前端从数据存储解耦到后端", mode: "server" },
  { id: 5, name: "⑤ 加入数据库", desc: "后端从内存解耦到数据库", mode: "server" },
  { id: 6, name: "⑥ 加入 AI", desc: "AI 能力从前端解耦到后端", mode: "server" },
  { id: 7, name: "⑦ React 组件化", desc: "页面从混乱解耦到组件", mode: "server" },
  { id: 8, name: "⑧ 技术选型", desc: "前端/后端/客户端怎么选", mode: "server" }
];

// 阶段理论知识
const stageTheories = [
  {
    stage: 1,
    title: "阶段 1：全部混在一起",
    content: "HTML、CSS、JavaScript 全部写在一个文件里。要改样式？翻半天。要改数据？动 HTML。要改交互？找半天。这就是「耦合」的痛点。",
    keyPoint: "计算机科学的核心是抽象，也叫解耦。把不同职责的东西分开，才能管好。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：AI 很喜欢写一个特别大特别长的文件。看到 AI 输出超长单文件时，要主动说：「把 HTML、CSS、JS 拆成独立文件」。"
  },
  {
    stage: 2,
    title: "阶段 2：数据分离",
    content: "数据从 HTML 解耦到 JavaScript 数组。HTML 只负责骨架，JS 负责数据。但数据仍然写死在代码里，刷新后动态添加的数据会丢失。",
    keyPoint: "分离让职责更清晰，但数据还没有真正独立。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：要建立「业务和数据分离」的意识。跟 AI 说「只改数据，别动页面」，它才不会乱碰你的 HTML。"
  },
  {
    stage: 3,
    title: "阶段 3：数据独立",
    content: "数据从 JS 解耦到独立的 JSON 文件。代码不再包含数据，只负责读取和渲染。但双击打开 HTML 时浏览器会阻止 fetch，必须启动服务器。",
    keyPoint: "数据独立让代码更干净，但前端仍然不能随意读写本地文件。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：JSON 是最常用的数据交换格式，是前后端之间、你和 AI 之间的通用语言。看得懂 JSON，就看得懂 API 在传什么。"
  },
  {
    stage: 4,
    title: "阶段 4：加入后端",
    content: "前端从数据存储解耦到后端。前端发 HTTP 请求到 API 层，后端处理并返回 JSON。前端只能调 API，不能直接操作数据库。",
    keyPoint: "前后端分离不是为了看起来专业，而是为了职责和安全。API 是前后端之间唯一的桥梁。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：API 是前后端通讯的手段，是前后端的「合同」。会读 API，就知道前端能要什么、后端该给什么。跟 AI 说「前端调 /api/cafes」比说「帮我存数据」准确十倍。"
  },
  {
    stage: 5,
    title: "阶段 5：加入数据库",
    content: "后端从内存解耦到数据库。数据保存在 SQLite 里，重启后还在。前端通过 API 写入，后端操作数据库。",
    keyPoint: "前端负责让用户操作，后端负责处理，数据库负责记住。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：AI 会问你用什么数据库。自己本地玩，选 SQLite（一个文件，零配置）；需要部署上线，建议 Supabase（免费、云托管）。"
  },
  {
    stage: 6,
    title: "阶段 6：加入 AI",
    content: "AI 能力从前端解耦到后端。前端只调自己的 API，后端再调 OpenRouter。API Key 只能待在后端，前端看不到。",
    keyPoint: "前端可以发请求，但不能替你保守秘密。AI Key 只能待在后端。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：AI 服务、API 服务的鉴权都需要 Key。Key 的统一归宿是 .env 文件，并且 .env 不进 Git。检查 AI 生成的代码：Key 只能出现在后端和 .env，绝不能出现在前端。"
  },
  {
    stage: 7,
    title: "阶段 7：React 组件化",
    content: "页面从混乱解耦到组件。React 把页面拆成独立的小块，每块只负责自己的显示和逻辑。状态驱动界面，组件复用。",
    keyPoint: "技术升级不是因为新技术更酷，而是旧结构已经承受不了新需求。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：React 是 AI 默认会选用的前端技术，几乎成了默认项。不用纠结选型，跟着学就行。改需求时告诉 AI 组件名（比如「只改 CafeCard」），它就不会全文重写。"
  },
  {
    stage: 8,
    title: "阶段 8：技术选型",
    content: "前端选 React/Vue/Next.js，后端选 Express/Hono/FastAPI/Flask，客户端选 Electron/Tauri/React Native/Flutter。选择标准是：平台、团队、性能、生态。",
    keyPoint: "不要问「哪个框架最好」，要问「我的项目要跑在什么平台、解决什么问题」。",
    vibeTip: "🤖 给 Vibe Coder 的提醒：AI 根据你的描述选框架。你说「部署到 Cloudflare」，它才推荐 Hono；你不说，它默认 Express。需求描述决定选型，说清楚平台和约束再让 AI 动手。"
  }
];

// 初始化
async function init() {
  await ensureSession();
  renderStageButtons();
  initBrowserTabs();
  initTheoryPanel();
  await loadStage();
  renderTask();
  log("欢迎来到前后端分离互动课堂！");
  log("当前是本地文件模式：双击打开 HTML，没有后端服务器。");
}

// 确保有 session
async function ensureSession() {
  try {
    const res = await fetch(`${API_BASE}/api/session`);
    if (res.ok) {
      const data = await res.json();
      sessionId = data.sessionId;
      currentStage = data.stage || 1;
      cafes = data.cafes || [];
      document.querySelector("#session-id").textContent = `Session: ${sessionId.slice(0, 8)}...`;
      return;
    }
  } catch (e) {
    // 没有 session，创建新的
  }

  try {
    const res = await fetch(`${API_BASE}/api/session`, { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      sessionId = data.sessionId;
      document.querySelector("#session-id").textContent = `Session: ${sessionId.slice(0, 8)}...`;
      return;
    }
  } catch (e) {
    // 本地演示模式：没有后端时，用内存模拟
  }

  // 本地演示 fallback
  sessionId = "local-demo-" + Math.random().toString(36).slice(2, 10);
  document.querySelector("#session-id").textContent = `Session: ${sessionId.slice(0, 8)}...`;
  log("本地演示模式：后端未启动，数据只保存在内存中。");
}

// 渲染阶段按钮
function renderStageButtons() {
  const container = document.querySelector("#stage-buttons");
  container.innerHTML = stages.map(s => `
    <button class="stage-btn ${s.id === currentStage ? "active" : ""}"
            data-stage="${s.id}"
            ${s.id > currentStage ? "disabled" : ""}>
      ${s.name}
    </button>
  `).join("");

  container.querySelectorAll(".stage-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const stage = parseInt(btn.dataset.stage);
      if (stage <= currentStage) {
        goToStage(stage);
      }
    });
  });
}

// 初始化浏览器标签
function initBrowserTabs() {
  const tabs = document.querySelectorAll(".browser-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const tabName = tab.dataset.tab;
      showBrowserTab(tabName);
    });
  });
}

// 初始化理论手册
function initTheoryPanel() {
  const theoryBtn = document.querySelector("#theory-btn");
  const theoryOverlay = document.querySelector("#theory-overlay");
  const closeTheory = document.querySelector("#close-theory");
  const theoryContent = document.querySelector("#theory-content");

  // 报名弹窗
  const enrollOverlay = document.querySelector("#enroll-overlay");
  const closeEnroll = document.querySelector("#close-enroll");
  const enrollBtn = document.querySelector("#enroll-btn");

  // 作业弹窗
  const homeworkOverlay = document.querySelector("#homework-overlay");
  const closeHomework = document.querySelector("#close-homework");
  const homeworkBtn = document.querySelector("#homework-btn");

  homeworkBtn.addEventListener("click", () => {
    homeworkOverlay.style.display = "flex";
  });

  closeHomework.addEventListener("click", () => {
    homeworkOverlay.style.display = "none";
  });

  homeworkOverlay.addEventListener("click", (e) => {
    if (e.target === homeworkOverlay) {
      homeworkOverlay.style.display = "none";
    }
  });

  function openEnroll() {
    enrollOverlay.style.display = "flex";
  }

  enrollBtn.addEventListener("click", openEnroll);

  // 理论手册里的报名按钮（事件委托，因为内容是动态生成的）
  theoryContent.addEventListener("click", (e) => {
    if (e.target.classList.contains("enroll-trigger")) {
      openEnroll();
    }
  });

  closeEnroll.addEventListener("click", () => {
    enrollOverlay.style.display = "none";
  });

  enrollOverlay.addEventListener("click", (e) => {
    if (e.target === enrollOverlay) {
      enrollOverlay.style.display = "none";
    }
  });

  theoryBtn.addEventListener("click", () => {
    theoryContent.innerHTML = `
      <div class="theory-stage" style="background:#fff3cd;border-color:#5c4033;">
        <h3>🤖 写给 Vibe Coder</h3>
        <p>AI 一出手就是阶段 7-8 的代码（React + 后端 + 数据库），它天生就知道解耦。但它不知道你的项目处在哪个阶段，也不知道为什么这么分。</p>
        <p>你理解了这个演进路径，才能判断 AI 是在过度设计还是偷工减料，才能在它改乱的时候把它拉回来。</p>
        <div style="margin-top:12px;">
          <button class="enroll-btn enroll-trigger" style="font-size:12px;padding:8px 16px;">🚀 报名下一期 Vibe Coding 实践营 →</button>
        </div>
      </div>
      ${stageTheories.map(t => `
        <div class="theory-stage">
          <h3>${t.title}</h3>
          <p>${t.content}</p>
          <div class="key-point">💡 ${t.keyPoint}</div>
          <div class="vibe-tip">${t.vibeTip}</div>
        </div>
      `).join("")}
    `;
    theoryOverlay.style.display = "flex";
  });

  closeTheory.addEventListener("click", () => {
    theoryOverlay.style.display = "none";
  });

  // 点击覆盖层背景关闭
  theoryOverlay.addEventListener("click", (e) => {
    if (e.target === theoryOverlay) {
      theoryOverlay.style.display = "none";
    }
  });
}

// 显示阶段理论卡片
function showStageTheoryCard(stageId) {
  const theory = stageTheories.find(t => t.stage === stageId);
  if (!theory) return;

  const card = document.querySelector("#stage-theory-card");
  const title = document.querySelector("#theory-card-title");
  const body = document.querySelector("#theory-card-body");
  const closeBtn = document.querySelector("#close-theory-card");

  title.textContent = theory.title;
  body.innerHTML = `
    <p>${theory.content}</p>
    <div class="key-point">💡 ${theory.keyPoint}</div>
    <div class="vibe-tip" style="margin-top:12px;">${theory.vibeTip}</div>
  `;

  card.style.display = "block";

  closeBtn.onclick = () => {
    card.style.display = "none";
  };
}

// 显示浏览器标签内容
function showBrowserTab(tabName) {
  const pageContent = document.querySelector("#page-content");
  const codeContent = document.querySelector("#code-content");
  const codeDisplay = document.querySelector("#code-display");

  if (tabName === "page") {
    pageContent.style.display = "block";
    codeContent.style.display = "none";
    return;
  }

  pageContent.style.display = "none";
  codeContent.style.display = "block";

  let code = "";
  switch (tabName) {
    case "html":
      code = getHTMLCode();
      break;
    case "css":
      code = getCSSCode();
      break;
    case "js":
      code = getJSCode();
      break;
  }

  codeDisplay.textContent = code;
}

// 获取当前阶段的 HTML 代码
function getHTMLCode() {
  switch (currentStage) {
    case 1:
      return `<!DOCTYPE html>
<html>
<head>
  <title>我的咖啡馆收藏夹</title>
  <style>
    body { font-family: sans-serif; max-width: 800px; margin: 0 auto; }
    .cafe-card { border: 1px solid #ddd; padding: 1rem; margin-bottom: 1rem; }
  </style>
</head>
<body>
  <h1>我的咖啡馆收藏夹</h1>

  <div class="cafe-card">
    <h3>山顶咖啡</h3>
    <p>地址：广州越秀区</p>
    <p>推荐理由：适合看城市日落</p>
  </div>

  <div class="cafe-card">
    <h3>旧城咖啡</h3>
    <p>地址：广州荔湾区</p>
    <p>推荐理由：藏在老西关骑楼里的安静角落</p>
  </div>

  <script>
    // 所有代码都在一个文件里：HTML + CSS + JS
    // 要改样式？翻半天。要改数据？动 HTML。要改交互？找半天。
    console.log("全部混在一起");
  </script>
</body>
</html>`;
    case 2:
      return `<!DOCTYPE html>
<html>
<head>
  <title>我的咖啡馆收藏夹</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>我的咖啡馆收藏夹</h1>
  <div id="cafe-list"></div>

  <script src="app.js"></script>
</body>
</html>`;
    case 3:
      return `<!DOCTYPE html>
<html>
<head>
  <title>我的咖啡馆收藏夹</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>我的咖啡馆收藏夹</h1>
  <div id="cafe-list"></div>

  <script src="app.js"></script>
</body>
</html>`;
    default:
      return `<!DOCTYPE html>
<html>
<head>
  <title>我的咖啡馆收藏夹</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>我的咖啡馆收藏夹</h1>
  <div id="cafe-list"></div>

  <script src="app.js"></script>
</body>
</html>`;
  }
}

// 获取当前阶段的 CSS 代码
function getCSSCode() {
  return `body {
  font-family: sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.cafe-card {
  border: 1px solid #ddd;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
}`;
}

// 获取当前阶段的 JS 代码
function getJSCode() {
  switch (currentStage) {
    case 1:
      return `// 阶段 1：纯 HTML，没有 JavaScript
// 所有内容都写在 HTML 里，要改内容只能改代码`;
    case 2:
      return `// 阶段 2：数据放在 JS 数组里
const cafes = [
  { name: "山顶咖啡", address: "广州越秀区", reason: "适合看城市日落" },
  { name: "旧城咖啡", address: "广州荔湾区", reason: "藏在老西关骑楼里的安静角落" }
];

// 渲染到页面
document.querySelector("#cafe-list").innerHTML = cafes.map(c => \`
  <div class="cafe-card">
    <h3>\${c.name}</h3>
    <p>地址：\${c.address}</p>
    <p>推荐理由：\${c.reason}</p>
  </div>
\`).join("");

// 问题：数据写死在代码里，刷新后动态添加的数据会丢失`;
    case 3:
      return `// 阶段 3：数据独立，数据从 JS 解耦到 JSON 文件
// 注意：双击打开 HTML 时，fetch 会失败！
// 必须启动本地服务器（如 npx serve）才能正常读取

async function loadCafes() {
  try {
    const response = await fetch("./cafes.json");
    const cafes = await response.json();
    renderCafes(cafes);
  } catch (error) {
    console.error("fetch 失败：", error);
    // 浏览器安全策略阻止了 file:// 协议下的 fetch
  }
}

function renderCafes(cafes) {
  document.querySelector("#cafe-list").innerHTML = cafes.map(c => \`
    <div class="cafe-card">
      <h3>\${c.name}</h3>
      <p>地址：\${c.address}</p>
      <p>推荐理由：\${c.reason}</p>
    </div>
  \`).join("");
}

loadCafes();`;
    case 4:
      return `// 阶段 4：加入后端，前端通过 API 与后端通信
// 前端不再直接读写数据，而是调用后端提供的 API

// 读取：前端发 GET 请求到 API 层
async function loadCafes() {
  const response = await fetch("/api/cafes");
  const cafes = await response.json();
  renderCafes(cafes);
}

// 写入：前端发 POST 请求到 API 层
async function addCafe(cafe) {
  await fetch("/api/cafes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cafe)
  });
  await loadCafes();
}

// 关键：前端只能调 API，不能直接操作数据库！`;
    case 5:
      return `// 阶段 5：加入数据库，前端通过 API 写入数据
// 前端发请求到 API 层，后端再操作数据库

async function loadCafes() {
  const response = await fetch("/api/cafes");
  const cafes = await response.json();
  renderCafes(cafes);
}

async function addCafe(cafe) {
  const response = await fetch("/api/cafes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cafe)
  });
  
  if (response.ok) {
    // 数据已保存到数据库
    await loadCafes();
  }
}

// 关键：前端不知道数据库的存在，只知道 API 接口`;
    case 6:
      return `// 阶段 6：加入 AI，前端只调自己的 API
// 前端看不到 OpenRouter，看不到 API Key

async function generateDescription(name, features) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, features })
  });
  
  const data = await response.json();
  return data.description;
}

// 对比：如果前端直接调 OpenRouter
// fetch("https://openrouter.ai/api/v1/chat/completions", {
//   headers: { "Authorization": "Bearer sk-or-v1-xxx" }  // Key 暴露！
// })
//
// 正确做法：前端只调自己的后端 API，Key 在后端`;
    case 7:
      return `// 阶段 7：React 组件化
// 前端用组件管理页面，通过 API 与后端通信

function CafeCard({ cafe }) {
  return (
    <div className="cafe-card">
      <h3>{cafe.name}</h3>
      <p>地址：{cafe.address}</p>
      <p>推荐理由：{cafe.reason}</p>
    </div>
  );
}

function App() {
  const [cafes, setCafes] = useState([]);
  
  useEffect(() => {
    fetch("/api/cafes")
      .then(res => res.json())
      .then(data => setCafes(data));
  }, []);
  
  return (
    <div>
      {cafes.map(cafe => <CafeCard key={cafe.id} cafe={cafe} />)}
    </div>
  );
}`;
    default:
      return `// 阶段 ${currentStage}`;
  }
}

// 进入某个阶段
async function goToStage(stage) {
  currentStage = stage;
  renderStageButtons();
  await loadStage();
  renderTask();

  // 重置到页面标签
  const tabs = document.querySelectorAll(".browser-tab");
  tabs.forEach(t => t.classList.remove("active"));
  tabs[0].classList.add("active");
  showBrowserTab("page");

  // 同步到后端（如果可用）
  try {
    await fetch(`${API_BASE}/api/session/stage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage })
    });
  } catch (e) {
    // 本地演示模式，忽略同步错误
  }
}

// 加载当前阶段内容
async function loadStage() {
  const content = document.querySelector("#page-content");
  const serverStatus = document.querySelector("#server-status");
  const modeBanner = document.querySelector("#mode-banner");
  const modeText = document.querySelector("#mode-text");
  const scene = document.querySelector(".scene");
  const networkSection = document.querySelector("#network-section");
  const backendSection = document.querySelector("#backend-section");
  const browserUrl = document.querySelector("#browser-url");
  const aiRoute = document.querySelector("#ai-route");
  const aiBox = document.querySelector("#ai-box");

  const stageInfo = stages.find(s => s.id === currentStage);
  const isLocalMode = stageInfo.mode === "local";

  // 更新模式提示
  if (isLocalMode || currentStage === 8) {
    modeBanner.className = "mode-banner local-mode";
    modeText.textContent = currentStage === 8 
      ? "📚 技术选型指南：前端 / 后端 / 客户端怎么选" 
      : "📁 本地文件模式：双击打开 HTML，没有后端服务器";
    scene.classList.add("local-only");
    networkSection.style.display = "none";
    backendSection.style.display = "none";
    browserUrl.textContent = "file:///Users/you/index.html";
  } else {
    modeBanner.className = "mode-banner server-mode";
    modeText.textContent = "🌐 前后端模式：浏览器访问服务器，前后端分离";
    scene.classList.remove("local-only");
    networkSection.style.display = "flex";
    backendSection.style.display = "flex";
    browserUrl.textContent = "http://localhost:5173";
  }

  // 阶段 6 才显示 AI 相关
  if (currentStage >= 6) {
    aiRoute.style.display = "block";
    aiBox.style.display = "flex";
  } else {
    aiRoute.style.display = "none";
    aiBox.style.display = "none";
  }

  // 阶段 4 显示内存/临时存储，阶段 5+ 才显示数据库
  const dataLayerTitle = document.querySelector("#data-layer-title");
  const storageIcon = document.querySelector("#storage-icon");
  const storageLabel = document.querySelector("#storage-label");
  
  if (currentStage === 4) {
    dataLayerTitle.textContent = "数据层（内存/临时存储）";
    storageIcon.textContent = "📦";
    storageLabel.textContent = "内存（重启丢失）";
  } else if (currentStage >= 5) {
    dataLayerTitle.textContent = "数据层（持久化）";
    storageIcon.textContent = "🗄️";
    storageLabel.textContent = "数据库";
  }

  // 重置服务器状态显示
  serverOnline = !isLocalMode;
  serverStatus.textContent = serverOnline ? "在线" : "离线";
  serverStatus.classList.toggle("online", serverOnline);

  // 根据阶段渲染不同内容
  switch (currentStage) {
    case 1:
      content.innerHTML = renderStaticHTML();
      log("阶段 1：纯 HTML。所有内容都写死在页面里，没有 JavaScript，没有后端。");
      break;
    case 2:
      content.innerHTML = renderJSData();
      log("阶段 2：数据放到 JS 数组里，HTML 只负责骨架。但数据仍然写死在代码里。");
      break;
    case 3:
      content.innerHTML = renderPublicAPI();
      log("阶段 3：数据独立。数据从 JS 解耦到 JSON 文件，但浏览器会阻止 fetch 本地文件。");
      break;
    case 4:
      content.innerHTML = renderWithBackend();
      log("阶段 4：加入后端。前端发 HTTP 请求到 API 层，后端处理并返回 JSON。");
      break;
    case 5:
      content.innerHTML = renderWithDatabase();
      log("阶段 5：加入数据库。前端通过 API 写入数据，后端操作数据库。");
      break;
    case 6:
      content.innerHTML = renderWithAI();
      log("阶段 6：加入 AI。前端只调自己的 API，后端再调 OpenRouter，Key 不暴露。");
      break;
    case 7:
      content.innerHTML = renderReact();
      log("阶段 7：React 组件化。页面变复杂后更容易维护。");
      break;
    case 8:
      content.innerHTML = renderFrameworkGuide();
      log("阶段 8：后端框架选择。Express、Hono、FastAPI、Flask 怎么选？");
      break;
  }
}

// 阶段 1：全部混在一起
function renderStaticHTML() {
  return `
    <h2>我的咖啡馆收藏夹</h2>
    <div class="cafe-card">
      <h3>山顶咖啡</h3>
      <p>地址：广州越秀区</p>
      <p>推荐理由：适合看城市日落</p>
    </div>
    <div class="cafe-card">
      <h3>旧城咖啡</h3>
      <p>地址：广州荔湾区</p>
      <p>推荐理由：藏在老西关骑楼里的安静角落</p>
    </div>
    <div style="margin-top:16px;padding:12px;background:#fff3cd;border:3px solid #3d2c1e;font-size:12px;">
      <strong>痛点：</strong>HTML、CSS、JavaScript 全部写在一个文件里。要改样式？翻半天。要改数据？动 HTML。要改交互？找半天。这就是「耦合」的代价。
    </div>
  `;
}

// 阶段 2：数据分离
function renderJSData() {
  const cafes = [
    { name: "山顶咖啡", address: "广州越秀区", reason: "适合看城市日落" },
    { name: "旧城咖啡", address: "广州荔湾区", reason: "藏在老西关骑楼里的安静角落" },
    { name: "滨江咖啡", address: "广州海珠区", reason: "临江而坐，适合朋友小聚" }
  ];

  return `
    <h2>我的咖啡馆收藏夹</h2>
    ${cafes.map(c => `
      <div class="cafe-card">
        <h3>${c.name}</h3>
        <p>地址：${c.address}</p>
        <p>推荐理由：${c.reason}</p>
      </div>
    `).join("")}
    <div style="margin-top:16px;padding:12px;background:#fff3cd;border:3px solid #3d2c1e;font-size:12px;">
      <strong>注意：</strong>数据现在放在 JavaScript 数组里，HTML 只负责骨架。但数据仍然写死在代码里，刷新后新增的数据会丢失。
    </div>
  `;
}

// 阶段 3：数据独立
function renderPublicAPI() {
  return `
    <h2>我的咖啡馆收藏夹</h2>
    <div id="fetch-demo" style="text-align:center;padding:40px;">
      <div style="font-size:24px;">🔍</div>
      <p>尝试从本地 JSON 文件加载数据...</p>
      <button class="pixel-btn" onclick="tryFetchLocalJSON()">尝试读取 cafes.json</button>
    </div>
    <div id="fetch-result" style="display:none;"></div>
    <div id="cafe-list" style="display:none;"></div>
    <div style="margin-top:16px;padding:12px;background:#fff3cd;border:3px solid #3d2c1e;font-size:12px;">
      <strong>关键发现：</strong>双击打开 HTML 时，浏览器安全策略会阻止 fetch 本地文件。必须启动本地服务器（如 npx serve），前端才能读到 JSON。
    </div>
  `;
}

// 尝试 fetch 本地 JSON
async function tryFetchLocalJSON() {
  const demo = document.querySelector("#fetch-demo");
  const result = document.querySelector("#fetch-result");
  
  demo.innerHTML = `
    <div style="font-size:24px;">⏳</div>
    <p>正在 fetch("./cafes.json")...</p>
  `;

  // 模拟 fetch 失败
  setTimeout(() => {
    demo.style.display = "none";
    result.style.display = "block";
    result.innerHTML = `
      <div class="cafe-card" style="background:#ffdddd;border-color:#c33;">
        <h3>❌ fetch 失败</h3>
        <p><strong>错误：</strong>浏览器安全策略阻止了 fetch 本地文件</p>
        <p>直接双击打开 HTML 时，浏览器不允许 fetch 同目录下的 JSON 文件。</p>
        <p>这是为了防止恶意网页读取用户电脑上的敏感文件。</p>
      </div>
      <div style="margin-top:12px;padding:12px;background:#d4edda;border:3px solid #3d2c1e;font-size:12px;">
        <strong>解决方案：</strong>启动本地服务器（如 <code>npx serve .</code>），让 JSON 文件通过 HTTP 提供，前端才能正常 fetch。
      </div>
      <button class="pixel-btn" style="margin-top:12px;" onclick="simulateServerJSON()">模拟启动服务器后读取</button>
    `;
    log("fetch 本地 JSON 失败：浏览器安全策略阻止了 file:// 协议下的 fetch 请求。");
  }, 1500);
}

// 模拟服务器提供 JSON
function simulateServerJSON() {
  const result = document.querySelector("#fetch-result");
  const list = document.querySelector("#cafe-list");
  
  result.innerHTML = `
    <div class="cafe-card" style="background:#ddffdd;border-color:#27c93f;">
      <h3>✅ 服务器启动成功</h3>
      <p>现在通过 http://localhost:3000/cafes.json 提供数据</p>
      <p>前端可以正常 fetch 了！</p>
    </div>
  `;

  setTimeout(() => {
    list.style.display = "block";
    list.innerHTML = `
      <div class="cafe-card">
        <h3>山顶咖啡</h3>
        <p>地址：广州越秀区</p>
        <p>推荐理由：适合看城市日落</p>
      </div>
      <div class="cafe-card">
        <h3>旧城咖啡</h3>
        <p>地址：广州荔湾区</p>
        <p>推荐理由：藏在老西关骑楼里的安静角落</p>
      </div>
      <div class="cafe-card">
        <h3>滨江咖啡</h3>
        <p>地址：广州海珠区</p>
        <p>推荐理由：临江而坐，适合朋友小聚</p>
      </div>
    `;
    log("服务器启动后，前端成功 fetch 到 JSON 数据。这就是后端的作用之一：提供数据访问接口。");
  }, 1000);
}

// 阶段 4：加入后端
function renderWithBackend() {
  return `
    <h2>我的咖啡馆收藏夹</h2>
    <div class="cafe-card">
      <input type="text" id="cafe-name" placeholder="咖啡馆名称" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
      <input type="text" id="cafe-address" placeholder="地址" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
      <button class="pixel-btn" onclick="addCafeFrontendOnly()">添加（只存前端）</button>
      <button class="pixel-btn" onclick="addCafeToBackend()">添加（存到后端）</button>
    </div>
    <div id="cafe-list"></div>
    <div style="margin-top:16px;padding:12px;background:#d4edda;border:3px solid #3d2c1e;font-size:12px;">
      <strong>现在有了后端：</strong>前端发 HTTP 请求，后端处理并返回 JSON。试试添加一家咖啡馆，然后刷新页面看看区别。
    </div>
  `;
}

// 阶段 5：加入数据库
function renderWithDatabase() {
  return `
    <h2>我的咖啡馆收藏夹</h2>
    <div class="cafe-card">
      <input type="text" id="cafe-name" placeholder="咖啡馆名称" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
      <input type="text" id="cafe-address" placeholder="地址" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
      <button class="pixel-btn" onclick="addCafeToBackend()">添加咖啡馆</button>
    </div>
    <div id="cafe-list"></div>
    <div style="margin-top:16px;padding:12px;background:#d4edda;border:3px solid #3d2c1e;font-size:12px;">
      <strong>现在有了数据库：</strong>数据保存在后端的 SQLite 数据库里。即使重启服务器，数据也不会丢失。
    </div>
  `;
}

// 阶段 6：加入 AI
function renderWithAI() {
  return `
    <h2>我的咖啡馆收藏夹</h2>

    <!-- 模式切换 -->
    <div class="cafe-card" style="background:#e8f4f8;">
      <h3>🔀 选择 AI 调用模式</h3>
      <div style="display:flex;gap:12px;margin-top:12px;">
        <button class="pixel-btn secondary" onclick="setAIMode('frontend')" id="mode-frontend-btn">前端直接调 AI</button>
        <button class="pixel-btn" onclick="setAIMode('backend')" id="mode-backend-btn">后端代理调 AI</button>
      </div>
      <div id="mode-desc" style="margin-top:12px;font-size:12px;"></div>
    </div>

    <!-- 前端直接调 AI 模式 -->
    <div id="frontend-ai-mode" style="display:none;">
      <div class="cafe-card" style="border-color:#c33;background:#ffdddd;">
        <h3>⚠️ 前端直接调 AI（危险）</h3>
        <input type="text" id="frontend-cafe-name" placeholder="咖啡馆名称" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
        <input type="text" id="frontend-cafe-feature" placeholder="特点" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
        <button class="pixel-btn" onclick="generateFrontendAI()">生成推荐语</button>
        <div style="margin-top:12px;padding:8px;background:#fff;border:2px solid #c33;font-size:11px;">
          <strong>暴露的代码：</strong><br>
          fetch("https://openrouter.ai/api/v1/chat/completions", {<br>
          &nbsp;&nbsp;headers: { "Authorization": "Bearer sk-or-v1-xxx" }<br>
          })
        </div>
      </div>
      <div id="frontend-ai-result"></div>
    </div>

    <!-- 后端代理调 AI 模式 -->
    <div id="backend-ai-mode" style="display:none;">
      <div class="cafe-card" style="border-color:#27c93f;background:#ddffdd;">
        <h3>✅ 后端代理调 AI（安全）</h3>
        <input type="text" id="backend-cafe-name" placeholder="咖啡馆名称" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
        <input type="text" id="backend-cafe-feature" placeholder="特点" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
        <button class="pixel-btn" onclick="generateBackendAI()">生成推荐语</button>
        <div style="margin-top:12px;padding:8px;background:#fff;border:2px solid #27c93f;font-size:11px;">
          <strong>前端只看到自己的 API：</strong><br>
          fetch("/api/generate", { method: "POST" })<br>
          <br>
          <strong>Key 在哪里？</strong> 在后端 .env 文件里，前端看不到。
        </div>
      </div>
      <div id="backend-ai-result"></div>
    </div>

    <div id="cafe-list"></div>
  `;
}

// 设置 AI 模式
function setAIMode(mode) {
  const frontendMode = document.querySelector("#frontend-ai-mode");
  const backendMode = document.querySelector("#backend-ai-mode");
  const frontendBtn = document.querySelector("#mode-frontend-btn");
  const backendBtn = document.querySelector("#mode-backend-btn");
  const modeDesc = document.querySelector("#mode-desc");

  if (mode === "frontend") {
    frontendMode.style.display = "block";
    backendMode.style.display = "none";
    frontendBtn.classList.add("active");
    backendBtn.classList.remove("active");
    modeDesc.innerHTML = "<strong>前端直接调 AI：</strong>Key 写在代码里，任何人打开 F12 都能看到，会被盗用。";
    log("切换到前端直接调 AI 模式：Key 暴露在前端代码里，任何人都能看到。");
  } else {
    frontendMode.style.display = "none";
    backendMode.style.display = "block";
    frontendBtn.classList.remove("active");
    backendBtn.classList.add("active");
    modeDesc.innerHTML = "<strong>后端代理调 AI：</strong>前端只调自己的 API，Key 藏在后端，安全。";
    log("切换到后端代理调 AI 模式：前端只调 /api/generate，Key 在后端。");
  }
}

// 前端直接调 AI（模拟 Key 泄露）
function generateFrontendAI() {
  const name = document.querySelector("#frontend-cafe-name")?.value;
  const feature = document.querySelector("#frontend-cafe-feature")?.value;
  if (!name || !feature) {
    log("请填写名称和特点");
    return;
  }

  const result = document.querySelector("#frontend-ai-result");
  result.innerHTML = `
    <div class="cafe-card" style="background:#fff3cd;border-color:#c33;">
      <h3>AI 推荐语（前端直接调）</h3>
      <p>「${name}」是一家很有特点的咖啡馆，${feature}，适合慢慢体验。</p>
      <div style="margin-top:12px;padding:8px;background:#ffdddd;border:2px solid #c33;font-size:11px;">
        <strong>⚠️ 警告：</strong>你的 API Key 已经暴露！任何人都可以在浏览器 F12 里看到它，并用你的 Key 调用 AI，花你的额度。
      </div>
    </div>
  `;
  log("前端直接调 AI：Key 暴露在前端，任何人都能看到并盗用！");
}

// 后端代理调 AI（安全）
function generateBackendAI() {
  const name = document.querySelector("#backend-cafe-name")?.value;
  const feature = document.querySelector("#backend-cafe-feature")?.value;
  if (!name || !feature) {
    log("请填写名称和特点");
    return;
  }

  animateRequest(true);
  log("前端请求自己的 API /api/generate...");

  setTimeout(() => {
    const result = document.querySelector("#backend-ai-result");
    result.innerHTML = `
      <div class="cafe-card" style="background:#ddffdd;border-color:#27c93f;">
        <h3>AI 推荐语（后端代理）</h3>
        <p>「${name}」是一家很有特点的咖啡馆，${feature}，适合慢慢体验。</p>
        <div style="margin-top:12px;padding:8px;background:#fff;border:2px solid #27c93f;font-size:11px;">
          <strong>✅ 安全：</strong>前端只调自己的 API，Key 藏在后端 .env 里，前端看不到。
        </div>
      </div>
    `;
    log("后端代理调 AI：前端只调 /api/generate，Key 安全地藏后端。");
    animateRequest(false);
  }, 1500);
}

// 阶段 7：React 组件化
function renderReact() {
  return `
    <h2>我的咖啡馆收藏夹</h2>
    <div class="cafe-card">
      <input type="text" id="cafe-name" placeholder="咖啡馆名称" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
      <input type="text" id="cafe-address" placeholder="地址" style="width:100%;padding:8px;margin-bottom:8px;border:3px solid #3d2c1e;" />
      <button class="pixel-btn" onclick="addCafeToBackend()">添加咖啡馆</button>
    </div>
    <div id="cafe-list"></div>
    <div style="margin-top:16px;padding:12px;background:#d4edda;border:3px solid #3d2c1e;font-size:12px;">
      <strong>现在用了 React：</strong>页面变复杂后，React 把页面拆成组件，状态驱动界面。这是组件化的咖啡馆卡片。
    </div>
  `;
}

// 阶段 8：技术选型
function renderFrameworkGuide() {
  return `
    <h2>技术选型指南</h2>

    <div style="margin-bottom:20px;">
      <h3 style="margin-bottom:12px;color:#5c4033;">🖥️ 前端（浏览器）</h3>
      <table style="width:100%;border-collapse:collapse;font-size:12px;">
        <tr style="background:#e8dfd6;">
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">框架</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">特点</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">适合场景</th>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>React</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">生态最大，组件化，灵活</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">大多数项目</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Vue</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">上手简单，文档友好，渐进式</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">快速原型，小团队</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Next.js</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">React 全栈框架，SSR/SSG</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">需要 SEO、服务端渲染</td>
        </tr>
      </table>
    </div>

    <div style="margin-bottom:20px;">
      <h3 style="margin-bottom:12px;color:#5c4033;">🍳 后端（服务器）</h3>
      <table style="width:100%;border-collapse:collapse;font-size:12px;">
        <tr style="background:#e8dfd6;">
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">框架</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">语言</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">特点</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">适合场景</th>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Express</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">Node.js</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">最成熟，生态最大</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">教学、中小型项目</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Hono</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">Node.js</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">超轻量，适配 Edge</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">Cloudflare Workers、Vercel Edge</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>FastAPI</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">Python</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">现代、异步、类型安全</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">高并发 API、AI 服务</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Flask</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">Python</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">简单灵活</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">AI/ML 项目、快速原型</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Next.js</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">Node.js</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">全栈框架，前后端一体</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">需要 SEO、统一全栈</td>
        </tr>
      </table>
    </div>

    <div style="margin-bottom:20px;">
      <h3 style="margin-bottom:12px;color:#5c4033;">📱 客户端（桌面/移动）</h3>
      <table style="width:100%;border-collapse:collapse;font-size:12px;">
        <tr style="background:#e8dfd6;">
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">框架</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">平台</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">特点</th>
          <th style="padding:8px;border:2px solid #3d2c1e;text-align:left;">适合场景</th>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Electron</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">桌面</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">成熟，生态大，包体积大</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">VS Code、Slack、Discord</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Tauri</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">桌面</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">轻量，Rust 核心，包体积小</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">新桌面项目，追求性能</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>React Native</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">移动</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">用 React 写原生应用</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">移动 App，React 团队</td>
        </tr>
        <tr>
          <td style="padding:8px;border:2px solid #3d2c1e;"><strong>Flutter</strong></td>
          <td style="padding:8px;border:2px solid #3d2c1e;">移动+桌面</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">Dart 语言，跨平台一致 UI</td>
          <td style="padding:8px;border:2px solid #3d2c1e;">追求一致 UI 的跨平台应用</td>
        </tr>
      </table>
    </div>

    <div style="padding:12px;background:#d4edda;border:3px solid #3d2c1e;font-size:12px;">
      <strong>选择标准：</strong>不要问「哪个框架最好」，要问「我的项目要跑在什么平台、解决什么问题、团队熟悉什么」。
    </div>
  `;
}

// 渲染任务
function renderTask() {
  const taskContent = document.querySelector("#task-content");

  switch (currentStage) {
    case 1:
      taskContent.innerHTML = `
        <p><strong>任务 1：找出「耦合」的痛点</strong></p>
        <p>阶段 1 把 HTML、CSS、JS 全部写在一个文件里。如果要改一个样式，会发生什么？</p>
        <button class="task-option" onclick="checkAnswer(1, 'a')">A. 直接在浏览器里改，很方便</button>
        <button class="task-option" onclick="checkAnswer(1, 'b')">B. 要在一大堆代码里找到对应的样式，很费劲</button>
        <button class="task-option" onclick="checkAnswer(1, 'c')">C. 刷新页面就好了</button>
      `;
      break;
    case 2:
      taskContent.innerHTML = `
        <p><strong>任务 2：找出「消失的数据」</strong></p>
        <p>阶段 2 的数据放在 JS 数组里。假设你在页面上用 JS 动态添加了一家咖啡馆（没改代码），然后刷新页面，这家新咖啡馆还在吗？</p>
        <button class="task-option" onclick="checkAnswer(2, 'a')">A. 还在，因为数据保存在 JS 数组里</button>
        <button class="task-option" onclick="checkAnswer(2, 'b')">B. 不在，因为刷新后 JS 重新执行，数组重新初始化，动态添加的数据丢失</button>
        <button class="task-option" onclick="checkAnswer(2, 'c')">C. 不在，因为浏览器自动清空了</button>
      `;
      break;
    case 3:
      taskContent.innerHTML = `
        <p><strong>任务 3：数据独立的局限</strong></p>
        <p>阶段 3 把数据从 JS 解耦到 JSON 文件。但双击打开 HTML 时，前端尝试 fetch("./cafes.json") 失败了。为什么？</p>
        <button class="task-option" onclick="checkAnswer(3, 'a')">A. JSON 文件格式错误</button>
        <button class="task-option" onclick="checkAnswer(3, 'b')">B. 浏览器安全策略阻止了 file:// 协议下的 fetch 请求</button>
        <button class="task-option" onclick="checkAnswer(3, 'c')">C. 电脑网络断了</button>
      `;
      break;
    case 4:
      taskContent.innerHTML = `
        <p><strong>任务 4：功能归属判断</strong></p>
        <p>现在有了后端。把下面的功能拖到正确的区域：</p>
        <div class="drag-container">
          <div class="drag-zone" id="frontend-zone">
            <h4>前厅能做</h4>
          </div>
          <div class="drag-zone" id="backend-zone">
            <h4>必须后厨做</h4>
          </div>
        </div>
        <div style="margin-top:12px;" id="drag-source">
          <div class="drag-item" draggable="true" data-answer="frontend" data-id="item-1">显示咖啡馆列表</div>
          <div class="drag-item" draggable="true" data-answer="backend" data-id="item-2">保存新咖啡馆</div>
          <div class="drag-item" draggable="true" data-answer="backend" data-id="item-3">调用 AI 生成推荐语</div>
          <div class="drag-item" draggable="true" data-answer="frontend" data-id="item-4">读取本地 JSON</div>
        </div>
        <button class="pixel-btn" style="margin-top:12px;" onclick="checkDragTask()">检查答案</button>
      `;
      initDragTask();
      break;
    case 5:
      taskContent.innerHTML = `
        <p><strong>任务 5：数据库的作用</strong></p>
        <p>为什么阶段 5 重启服务器后数据还在？</p>
        <button class="task-option" onclick="checkAnswer(5, 'a')">A. 因为浏览器记住了数据</button>
        <button class="task-option" onclick="checkAnswer(5, 'b')">B. 因为数据保存在后端的 SQLite 数据库文件里</button>
        <button class="task-option" onclick="checkAnswer(5, 'c')">C. 因为数据自动同步到云端</button>
      `;
      break;
    case 6:
      taskContent.innerHTML = `
        <p><strong>任务 6：对比两种 AI 调用模式</strong></p>
        <p>在上方切换「前端直接调 AI」和「后端代理调 AI」，观察两种模式的区别。</p>
        <p>问题：哪种模式下，前端代码里能看到 API Key？</p>
        <button class="task-option" onclick="checkAnswer(6, 'a')">A. 两种模式都能看到</button>
        <button class="task-option" onclick="checkAnswer(6, 'b')">B. 只有前端直接调 AI 模式能看到</button>
        <button class="task-option" onclick="checkAnswer(6, 'c')">C. 两种模式都看不到</button>
      `;
      break;
    case 7:
      taskContent.innerHTML = `
        <p><strong>任务 7：React 解决了什么问题</strong></p>
        <p>当页面变复杂时，React 最主要解决了什么问题？</p>
        <button class="task-option" onclick="checkAnswer(7, 'a')">A. 让页面加载更快</button>
        <button class="task-option" onclick="checkAnswer(7, 'b')">B. 组件复用和状态管理</button>
        <button class="task-option" onclick="checkAnswer(7, 'c')">C. 让后端更强大</button>
      `;
      break;
    case 8:
      taskContent.innerHTML = `
        <p><strong>任务 8：技术选型</strong></p>
        <p>你的团队只会 JavaScript，要做一个桌面应用，应该选择哪个框架？</p>
        <button class="task-option" onclick="checkAnswer(8, 'a')">A. Flutter</button>
        <button class="task-option" onclick="checkAnswer(8, 'b')">B. Electron 或 Tauri</button>
        <button class="task-option" onclick="checkAnswer(8, 'c')">C. FastAPI</button>
      `;
      break;
    default:
      taskContent.innerHTML = `
        <p><strong>当前阶段任务</strong></p>
        <p>观察前厅和后厨的交互，理解为什么需要这一步。</p>
        <p>完成当前阶段后，点击上方阶段按钮进入下一步。</p>
      `;
  }
}

// 检查答案
async function checkAnswer(taskId, answer) {
  const options = document.querySelectorAll(".task-option");
  options.forEach(opt => opt.classList.remove("correct", "wrong"));

  let correct = false;
  if (taskId === 1 && answer === "b") correct = true;
  if (taskId === 2 && answer === "b") correct = true;
  if (taskId === 3 && answer === "b") correct = true;
  if (taskId === 5 && answer === "b") correct = true;
  if (taskId === 6 && answer === "b") correct = true;
  if (taskId === 7 && answer === "b") correct = true;
  if (taskId === 8 && answer === "b") correct = true;

  const selected = Array.from(options).find(opt =>
    opt.textContent.includes(answer.toUpperCase())
  );

  if (selected) {
    selected.classList.add(correct ? "correct" : "wrong");
  }

  if (correct) {
    confetti({ particleCount: 100, spread: 70 });
    log("回答正确！");
    await saveProgress(`task-${taskId}`, true);
    // 显示阶段理论卡片
    showStageTheoryCard(currentStage);
    setTimeout(() => goToStage(currentStage + 1), 2000);
  } else {
    if (taskId === 1) {
      log("再想想。全部混在一起时，改样式要在一大堆代码里找，这就是「耦合」的痛点。");
    } else if (taskId === 2) {
      log("再想想。JS 数组在刷新后会重新初始化，动态添加的数据只存在内存里，会丢失。");
    } else if (taskId === 3) {
      log("再想想。数据独立后，浏览器为了安全，仍然不允许网页随意读取本地文件。必须启动服务器，通过 HTTP 提供 JSON。");
    } else if (taskId === 6) {
      log("再想想。前端直接调 AI 时，Key 写在代码里，任何人都能看到。后端代理时，Key 藏在后端。");
    } else {
      log("再想想。");
    }
  }
}

// 拖拽任务
function initDragTask() {
  const items = document.querySelectorAll(".drag-item");
  const zones = document.querySelectorAll(".drag-zone");

  items.forEach(item => {
    // 移除旧的事件监听，避免重复绑定
    item.removeEventListener("dragstart", handleDragStart);
    item.addEventListener("dragstart", handleDragStart);
  });

  zones.forEach(zone => {
    zone.removeEventListener("dragover", handleDragOver);
    zone.removeEventListener("drop", handleDrop);
    zone.addEventListener("dragover", handleDragOver);
    zone.addEventListener("drop", handleDrop);
  });
}

function handleDragStart(e) {
  // 记录被拖元素的 ID
  e.dataTransfer.setData("text/plain", e.target.dataset.id);
  e.dataTransfer.effectAllowed = "move";
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
}

function handleDrop(e) {
  e.preventDefault();
  const itemId = e.dataTransfer.getData("text/plain");
  const draggedItem = document.querySelector(`[data-id="${itemId}"]`);
  
  if (draggedItem && e.currentTarget.classList.contains("drag-zone")) {
    // 移动元素到目标区域
    e.currentTarget.appendChild(draggedItem);
    // 重新绑定事件，确保元素在新区块也能再拖
    initDragTask();
  }
}

async function checkDragTask() {
  const frontendZone = document.querySelector("#frontend-zone");
  const backendZone = document.querySelector("#backend-zone");
  const sourceZone = document.querySelector("#drag-source");

  const frontendItems = Array.from(frontendZone.querySelectorAll(".drag-item"));
  const backendItems = Array.from(backendZone.querySelectorAll(".drag-item"));
  const sourceItems = Array.from(sourceZone.querySelectorAll(".drag-item"));

  // 检查是否所有 4 个元素都已归类
  const allClassified = sourceItems.length === 0 && frontendItems.length + backendItems.length === 4;

  // 检查分类是否正确
  const correct =
    allClassified &&
    frontendItems.length === 2 &&
    backendItems.length === 2 &&
    frontendItems.every(i => i.dataset.answer === "frontend") &&
    backendItems.every(i => i.dataset.answer === "backend");

  if (correct) {
    confetti({ particleCount: 100, spread: 70 });
    log("功能归属判断正确！");
    await saveProgress("task-4", true);
    // 显示阶段理论卡片
    showStageTheoryCard(currentStage);
    setTimeout(() => goToStage(currentStage + 1), 2000);
  } else if (!allClassified) {
    log("还有功能没归类，把 4 个功能都拖到正确的区域再检查。");
  } else {
    log("再想想：需要保存数据、调用 AI、处理密钥的功能，必须放在后端。");
  }
}

// 钥匙任务
function initKeyTask() {
  const key = document.querySelector("#key");
  const safe = document.querySelector("#safe");

  key.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", "key");
  });

  safe.addEventListener("dragover", (e) => e.preventDefault());
  safe.addEventListener("drop", (e) => {
    e.preventDefault();
    key.style.display = "none";
    safe.innerHTML = "🔑";
    safe.style.background = "#ddffdd";
  });
}

async function checkKeyTask() {
  const safe = document.querySelector("#safe");
  if (safe.innerHTML === "🔑") {
    confetti({ particleCount: 100, spread: 70 });
    log("正确！AI Key 和数据库密码一样，只能待在后端。");
    await saveProgress("task-6", true);
    setTimeout(() => goToStage(currentStage + 1), 1500);
  } else {
    log("钥匙还在前厅，路人会偷走它。快拖到保险箱里！");
  }
}

// 添加咖啡馆（只存前端）
function addCafeFrontendOnly() {
  const name = document.querySelector("#cafe-name")?.value;
  const address = document.querySelector("#cafe-address")?.value;
  if (!name || !address) {
    log("请填写名称和地址");
    return;
  }

  cafes.push({ id: Date.now(), name, address });
  renderCafeList();
  log(`已添加「${name}」（只存在前端内存里，刷新就没了）`);

  // 动画：请求线不亮
  animateRequest(false);
}

// 添加咖啡馆（存到后端）
async function addCafeToBackend() {
  const name = document.querySelector("#cafe-name")?.value;
  const address = document.querySelector("#cafe-address")?.value;
  if (!name || !address) {
    log("请填写名称和地址");
    return;
  }

  // 动画：请求线亮起
  animateRequest(true);
  triggerAPIRoute("route-post-cafes");
  log("前端发 POST 请求到 /api/cafes...");

  try {
    const res = await fetch(`${API_BASE}/api/cafes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, address })
    });

    if (res.ok) {
      const newCafe = await res.json();
      cafes.push(newCafe);
      renderCafeList();
      showDatabaseBadge();
      log(`已添加「${name}」（保存到后端）`);
      confetti({ particleCount: 50, spread: 50 });
    } else {
      throw new Error("后端响应失败");
    }
  } catch (e) {
    // 本地演示模式：模拟后端保存
    const newCafe = { id: Date.now(), name, address, createdAt: new Date().toISOString() };
    cafes.push(newCafe);
    renderCafeList();
    showDatabaseBadge();
    log(`已添加「${name}」（本地演示：模拟保存到后端）`);
    confetti({ particleCount: 50, spread: 50 });
  } finally {
    // 确保动画一定关闭
    setTimeout(() => {
      animateRequest(false);
      untriggerAPIRoute("route-post-cafes");
    }, 800);
  }
}

// 高亮 API 路由
function triggerAPIRoute(routeId) {
  const route = document.querySelector(`#${routeId}`);
  if (route) {
    route.classList.add("triggered");
  }
}

// 取消高亮 API 路由
function untriggerAPIRoute(routeId) {
  const route = document.querySelector(`#${routeId}`);
  if (route) {
    route.classList.remove("triggered");
  }
}

// 显示数据库新数据标记
function showDatabaseBadge() {
  const badge = document.querySelector("#db-badge");
  if (!badge) return;

  badge.style.display = "block";
  badge.classList.remove("fade-out");

  // 3 秒后淡出
  setTimeout(() => {
    badge.classList.add("fade-out");
    setTimeout(() => {
      badge.style.display = "none";
    }, 1000);
  }, 3000);
}

// 渲染咖啡馆列表
function renderCafeList() {
  const list = document.querySelector("#cafe-list");
  if (!list) return;

  list.innerHTML = cafes.map(c => `
    <div class="cafe-card">
      <h3>${c.name}</h3>
      <p>地址：${c.address}</p>
      ${c.reason ? `<p>推荐理由：${c.reason}</p>` : ""}
    </div>
  `).join("");
}

// 生成 AI 推荐语（兼容旧代码，阶段 6 已改用新模式）
async function generateAIRecommendation() {
  const name = document.querySelector("#cafe-name")?.value;
  const feature = document.querySelector("#cafe-feature")?.value;
  if (!name || !feature) {
    log("请填写名称和特点");
    return;
  }

  animateRequest(true);
  log("前端请求自己的 API /api/generate...");

  setTimeout(() => {
    const result = document.querySelector("#ai-result");
    if (result) {
      result.innerHTML = `
        <div class="cafe-card" style="background:#ddffdd;border-color:#27c93f;">
          <h3>AI 推荐语</h3>
          <p>「${name}」是一家很有特点的咖啡馆，${feature}，适合慢慢体验。</p>
        </div>
      `;
    }
    log("AI 推荐语生成完成！");
    animateRequest(false);
  }, 1500);
}

// 请求动画
function animateRequest(active) {
  const line = document.querySelector("#request-line");
  const label = document.querySelector("#request-label");

  if (!line || !label) return;

  if (active) {
    line.classList.add("active");
    label.textContent = "请求中...";
  } else {
    line.classList.remove("active");
    label.textContent = "等待操作...";
  }
}

// 保存任务进度
async function saveProgress(taskId, completed) {
  try {
    await fetch(`${API_BASE}/api/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskId, completed })
    });
  } catch (e) {
    // 本地演示模式，忽略同步错误
  }
}

// 日志
function log(message) {
  const logContent = document.querySelector("#log-content");
  const time = new Date().toLocaleTimeString();
  logContent.innerHTML = `<div>[${time}] ${message}</div>` + logContent.innerHTML;
}

// 重置进度
document.querySelector("#reset-btn").addEventListener("click", async () => {
  if (confirm("确定要重置所有进度吗？")) {
    document.cookie = "session_id=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    location.reload();
  }
});

// 启动
init();
