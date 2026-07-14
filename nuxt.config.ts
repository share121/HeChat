// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxt/ui", "@pinia/nuxt"],
  ssr: false,
  css: ["~/assets/css/main.css"],
  runtimeConfig: {
    public: {
      // 本地留空 → 走同源 /api/auth 代理；生产填 worker 域名
      authBaseUrl: process.env.NUXT_PUBLIC_AUTH_BASE_URL || "",
    },
  },
  nitro: {
    devProxy: {
      // 本地开发：把前端的 /api/auth 代理到本地 worker（localhost:8787），保证 cookie 同站
      "/api/auth": {
        target: "http://localhost:8787",
        changeOrigin: true,
        prependPath: false,
      },
    },
  },
  devServer: {
    host: "0.0.0.0",
  },
  vite: {
    clearScreen: false,
    envPrefix: ["VITE_", "TAURI_"],
    server: {
      strictPort: true,
    },
    build: {
      target: "es2015",
    },
  },
  postcss: {
    plugins: {
      "postcss-preset-env": {
        stage: 2,
        features: {
          "nesting-rules": true,
        },
      },
    },
  },
  ignore: ["**/src-tauri/**"],
});
