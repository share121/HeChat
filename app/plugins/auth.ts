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
  // 本地开发走同源代理（authBaseUrl 为空 → 请求发到 /api/auth，由 Nuxt dev proxy 转发到 worker）
  // 生产环境在部署时设置 NUXT_PUBLIC_AUTH_BASE_URL=https://你的worker域名
  const authClient = createAuthClient({
    baseURL: config.public.authBaseUrl || undefined,
  });

  return {
    provide: {
      auth: authClient,
    },
  };
});
