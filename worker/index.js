// Cloudflare Worker 后端：处理匿名 session、阶段进度、咖啡馆数据
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 静态资源直接返回
    if (url.pathname === "/" || url.pathname.startsWith("/public")) {
      return env.ASSETS.fetch(request);
    }

    // API 路由
    if (url.pathname === "/api/session" && request.method === "POST") {
      return createSession(env);
    }

    if (url.pathname === "/api/session" && request.method === "GET") {
      return getSession(request, env);
    }

    if (url.pathname === "/api/session/stage" && request.method === "POST") {
      return updateStage(request, env);
    }

    if (url.pathname === "/api/cafes" && request.method === "GET") {
      return getCafes(request, env);
    }

    if (url.pathname === "/api/cafes" && request.method === "POST") {
      return addCafe(request, env);
    }

    if (url.pathname === "/api/progress" && request.method === "POST") {
      return saveProgress(request, env);
    }

    return new Response("Not Found", { status: 404 });
  }
};

function getSessionId(request) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/session_id=([^;]+)/);
  return match ? match[1] : null;
}

async function createSession(env) {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    "INSERT INTO sessions (id, stage, cafes) VALUES (?, 1, '[]')"
  ).bind(id).run();

  return new Response(JSON.stringify({ sessionId: id }), {
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": `session_id=${id}; Path=/; HttpOnly; SameSite=Lax`
    }
  });
}

async function getSession(request, env) {
  const id = getSessionId(request);
  if (!id) {
    return new Response(JSON.stringify({ error: "No session" }), { status: 401 });
  }

  const row = await env.DB.prepare(
    "SELECT * FROM sessions WHERE id = ?"
  ).bind(id).first();

  if (!row) {
    return new Response(JSON.stringify({ error: "Session not found" }), { status: 404 });
  }

  return new Response(JSON.stringify({
    sessionId: row.id,
    stage: row.stage,
    cafes: JSON.parse(row.cafes || "[]")
  }), {
    headers: { "Content-Type": "application/json" }
  });
}

async function updateStage(request, env) {
  const id = getSessionId(request);
  if (!id) {
    return new Response(JSON.stringify({ error: "No session" }), { status: 401 });
  }

  const { stage } = await request.json();
  await env.DB.prepare(
    "UPDATE sessions SET stage = ? WHERE id = ?"
  ).bind(stage, id).run();

  return new Response(JSON.stringify({ ok: true }), {
    headers: { "Content-Type": "application/json" }
  });
}

async function getCafes(request, env) {
  const id = getSessionId(request);
  if (!id) {
    return new Response(JSON.stringify({ error: "No session" }), { status: 401 });
  }

  const row = await env.DB.prepare(
    "SELECT cafes FROM sessions WHERE id = ?"
  ).bind(id).first();

  return new Response(JSON.stringify({
    cafes: JSON.parse(row?.cafes || "[]")
  }), {
    headers: { "Content-Type": "application/json" }
  });
}

async function addCafe(request, env) {
  const id = getSessionId(request);
  if (!id) {
    return new Response(JSON.stringify({ error: "No session" }), { status: 401 });
  }

  const body = await request.json();
  const row = await env.DB.prepare(
    "SELECT cafes FROM sessions WHERE id = ?"
  ).bind(id).first();

  const cafes = JSON.parse(row?.cafes || "[]");
  const newCafe = {
    id: Date.now(),
    ...body,
    createdAt: new Date().toISOString()
  };
  cafes.push(newCafe);

  await env.DB.prepare(
    "UPDATE sessions SET cafes = ? WHERE id = ?"
  ).bind(JSON.stringify(cafes), id).run();

  return new Response(JSON.stringify(newCafe), {
    status: 201,
    headers: { "Content-Type": "application/json" }
  });
}

async function saveProgress(request, env) {
  const id = getSessionId(request);
  if (!id) {
    return new Response(JSON.stringify({ error: "No session" }), { status: 401 });
  }

  const { taskId, completed } = await request.json();
  await env.DB.prepare(
    "INSERT OR REPLACE INTO progress (session_id, task_id, completed) VALUES (?, ?, ?)"
  ).bind(id, taskId, completed ? 1 : 0).run();

  return new Response(JSON.stringify({ ok: true }), {
    headers: { "Content-Type": "application/json" }
  });
}
