<script setup lang="ts">
const auth = useAuthStore();
const errorMsg = ref("");
const loading = ref(false);

async function onLogin() {
  loading.value = true;
  errorMsg.value = "";
  try {
    const res = await auth.login();
    if (!res) {
      errorMsg.value = "登录失败: 未知错误";
    } else if (res.error) {
      errorMsg.value = res.error.message
        ? `登录失败: ${res.error.message}`
        : `登录失败: ${res.error.status} ${res.error.statusText}`;
    } else {
      await navigateTo("/");
    }
  } catch (e) {
    errorMsg.value = `登录失败: ${e}`;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <UContainer class="flex min-h-screen items-center justify-center p-4">
    <UCard class="w-full max-w-sm">
      <template #header>
        <h1 class="text-lg font-semibold">登录</h1>
      </template>
      <form class="space-y-4" @submit.prevent="onLogin">
        <UFormField label="用户名 / 邮箱">
          <UInput
            v-model="auth.identifier"
            type="text"
            autocomplete="username"
            placeholder="用户名或邮箱"
            class="w-full"
          />
        </UFormField>
        <UFormField label="密码">
          <UInput
            v-model="auth.password"
            type="password"
            placeholder="••••••••"
            class="w-full"
          />
        </UFormField>
        <p v-if="errorMsg" class="text-sm text-red-500">{{ errorMsg }}</p>
        <UButton type="submit" :loading="loading" block>登录</UButton>
        <ULink to="/register" class="text-sm">没有账号？去注册</ULink>
      </form>
    </UCard>
  </UContainer>
</template>
