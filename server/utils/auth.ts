import { betterAuth, type BetterAuthOptions } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { haveIBeenPwned, username } from "better-auth/plugins";
import { i18n } from "@better-auth/i18n";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "../db/schema";
import { zhErrors } from "../locales";

let _auth: ReturnType<typeof betterAuth> | null = null;

export function getAuth(env: Env): ReturnType<typeof betterAuth> {
  if (!_auth) {
    const db = drizzle(env.DB, { schema });
    _auth = betterAuth({
      // baseURL 用于回调/链接拼接；本地来自 .dev.vars，生产来自 wrangler vars。
      baseURL: env.BETTER_AUTH_URL || undefined,
      // 会话签名密钥（本地 .dev.vars，生产 wrangler secret）
      secret: env.BETTER_AUTH_SECRET,
      database: drizzleAdapter(db, { provider: "sqlite" }),
      emailAndPassword: {
        enabled: true,
      },
      trustedOrigins: [
        "http://tauri.localhost",
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
      ],
      plugins: [
        haveIBeenPwned(),
        username(),
        i18n({
          defaultLocale: "zh",
          detection: ["header", "cookie"],
          translations: { zh: zhErrors },
        }),
      ],
    } as BetterAuthOptions);
  }
  return _auth!;
}
