import { createAuthClient } from "better-auth/vue";

export default defineNuxtPlugin(() => {
  if (!import.meta.client) {
    return {
      provide: {
        auth: undefined as undefined | ReturnType<typeof createAuthClient>,
      },
    };
  }

  const config = useRuntimeConfig();
  // Web 端 baseUrl 留空 → 走同源 /api/auth（由 Nitro 处理），无需跨域。
  // Tauri 构建时设 NUXT_PUBLIC_BASE_URL=https://hechat.s121.top → 全 API（含 auth）走云端。
  const authClient = createAuthClient({
    baseURL: config.public.baseUrl || undefined,
  });

  return {
    provide: {
      auth: authClient,
    },
  };
});
