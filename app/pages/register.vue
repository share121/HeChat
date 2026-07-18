<script setup lang="ts">
const auth = useAuthStore();
const errorMsg = ref("");
const loading = ref(false);

async function onRegister() {
  loading.value = true;
  errorMsg.value = "";
  try {
    const res = await auth.register();
    if (!res) {
      errorMsg.value = "注册失败: 未知错误";
    } else if (res.error) {
      errorMsg.value = res.error.message
        ? `注册失败: ${res.error.message}`
        : `注册失败: ${res.error.status} ${res.error.statusText}`;
    } else {
      await navigateTo("/");
    }
  } catch (e) {
    errorMsg.value = `注册失败: ${e}`;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <UContainer class="flex min-h-screen items-center justify-center p-4">
    <UCard class="w-full max-w-sm">
      <template #header>
        <h1 class="text-lg font-semibold">注册</h1>
      </template>
      <form class="space-y-4" @submit.prevent="onRegister">
        <UFormField label="用户名">
          <UInput
            v-model="auth.username"
            type="text"
            autocomplete="username"
            placeholder="登录用的用户名"
            class="w-full"
          />
        </UFormField>
        <UFormField label="邮箱">
          <UInput
            v-model="auth.email"
            type="email"
            placeholder="you@example.com"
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
        <UFormField label="昵称">
          <UInput v-model="auth.name" placeholder="你的昵称" class="w-full" />
        </UFormField>
        <p v-if="errorMsg" class="text-sm text-red-500">{{ errorMsg }}</p>
        <UButton type="submit" :loading="loading" block>注册</UButton>
        <ULink to="/login" class="text-sm">已有账号？去登录</ULink>
      </form>
    </UCard>
  </UContainer>
</template>
