// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxt/ui"],
  vite: {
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
});
