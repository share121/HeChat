import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { haveIBeenPwned } from "better-auth/plugins";
import { i18n } from "@better-auth/i18n";
import { getDb } from "./db";
import { zhErrors } from "./locales";

export function getAuth(env: CloudflareBindings) {
  return betterAuth({
    // baseURL 用于回调/链接拼接
    baseURL: env.BETTER_AUTH_URL || undefined,
    // 会话签名密钥（本地来自 .dev.vars，生产来自 wrangler secret）
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDb(env.DB), {
      provider: "sqlite",
    }),
    emailAndPassword: {
      enabled: true,
    },
    trustedOrigins: ["http://tauri.localhost"],
    plugins: [
      haveIBeenPwned(),
      i18n({
        defaultLocale: "zh",
        detection: ["header", "cookie"],
        translations: { zh: zhErrors },
      }),
    ],
  });
}
