// 统一 auth 状态中枢：会话 + 登录/注册表单草稿 + 动作
// Pinia setup store，全应用共享同一份实例
export const useAuthStore = defineStore("auth", () => {
  const { $auth } = useNuxtApp();

  // 会话（镜像 Better Auth 的响应式 session，作为全应用唯一真相源）
  const session = $auth?.useSession();

  // 登录/注册表单草稿：跨页保留，成功或离开时清空
  const email = ref("");
  const password = ref("");
  const name = ref("");

  function resetForm() {
    email.value = "";
    password.value = "";
    name.value = "";
  }

  async function login() {
    if (!$auth) return;
    const res = await $auth.signIn.email({
      email: email.value,
      password: password.value,
    });
    if (!res.error) resetForm();
    return res;
  }

  async function register() {
    if (!$auth) return;
    const res = await $auth.signUp.email({
      email: email.value,
      password: password.value,
      name: name.value,
    });
    if (!res.error) resetForm();
    return res;
  }

  function logout() {
    if (!$auth) return;
    return $auth.signOut();
  }

  return { session, email, password, name, resetForm, login, register, logout };
});
