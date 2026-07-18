// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-07-16",
  devtools: { enabled: true },
  modules: ["nitro-cloudflare-dev", "@nuxt/eslint", "@nuxt/ui", "@pinia/nuxt"],
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      htmlAttrs: {
        lang: "zh-CN",
      },
    },
  },
  runtimeConfig: {
    public: {
      // 本地留空；生产填 worker 域名
      baseUrl: "",
    },
  },
  devServer: {
    host: "0.0.0.0",
  },
  nitro: {
    preset: "cloudflare_module",
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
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
