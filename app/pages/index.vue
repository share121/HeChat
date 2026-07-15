<script setup lang="ts">
const auth = useAuthStore();

async function logout() {
  await auth.logout();
}
</script>

<template>
  <UContainer class="p-8">
    <h1 class="mb-4 text-xl font-bold">HeChat</h1>
    <template v-if="auth.session?.data?.user">
      <p class="mb-4">已登录：{{ auth.session.data.user.email }}</p>
      <UButton color="error" @click="logout">退出登录</UButton>
    </template>
    <template v-else>
      <UButton to="/login">去登录</UButton>
    </template>
  </UContainer>
</template>
