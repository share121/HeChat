import { Hono } from "hono";
import { cors } from "hono/cors";
import { getAuth } from "./auth";

const app = new Hono<{ Bindings: CloudflareBindings }>();

const ALLOWED_ORIGINS = new Set<string>([
  "https://hechat.s121.top", // 生产 Web（同域，列出以防子域/未来拆分）
  "http://localhost:3000", // Nuxt 本地开发
  "http://127.0.0.1:3000", // 本地开发（IP 形式）
  "http://tauri.localhost", // Tauri 桌面端（未来启用，与 better-auth trustedOrigins 对齐）
]);

app.use(
  "/api/auth/*",
  cors({
    origin: (origin) => (ALLOWED_ORIGINS.has(origin) ? origin : null),
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type", "Cookie"],
    credentials: true,
    maxAge: 600,
  }),
);

app.on(["GET", "POST", "OPTIONS"], "/api/auth/*", (c) => {
  return getAuth(c.env).handler(c.req.raw);
});

app.get("/api/user", async (c) => {
  const session = await getAuth(c.env).api.getSession({
    headers: c.req.raw.headers,
  });
  if (!session) {
    return c.json({ error: "unauthorized" }, 401);
  }
  return c.json({ user: session.user });
});

export default app;
