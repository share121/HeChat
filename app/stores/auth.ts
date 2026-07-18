// 统一 auth 状态中枢：会话 + 登录/注册表单草稿 + 动作
// Pinia setup store，全应用共享同一份实例
export const useAuthStore = defineStore("auth", () => {
  const { $auth, $session } = useNuxtApp();

  // 会话：来自插件的 SSR 预取 ref（首屏即正确登录态，无闪烁）。
  // 鉴权动作后该 ref 不会自动更新，由 refresh() 统一同步。
  const session = $session;

  // 登录/注册表单草稿：跨页保留，成功或离开时清空
  const email = ref("");
  const password = ref("");
  const name = ref("");

  function resetForm() {
    email.value = "";
    password.value = "";
    name.value = "";
  }

  // 重新拉取会话并写回 session ref（客户端同源请求自动带 cookie）。
  // 并发去重：显式调用与信号触发若重叠，合并为同一次 get-session。
  let refreshing: Promise<void> | null = null;
  function refresh() {
    if (refreshing) return refreshing;
    refreshing = (async () => {
      const { data } = await $auth.getSession();
      session.value = data ?? null;
    })().finally(() => {
      refreshing = null;
    });
    return refreshing;
  }

  if (import.meta.client) {
    let primed = false;
    $auth.$store.listen("$sessionSignal", () => {
      if (!primed) {
        primed = true;
        return;
      }
      refresh();
    });
  }

  async function login() {
    const res = await $auth.signIn.email({
      email: email.value,
      password: password.value,
    });
    if (!res.error) resetForm();
    return res;
  }

  async function register() {
    const res = await $auth.signUp.email({
      email: email.value,
      password: password.value,
      name: name.value,
    });
    if (!res.error) resetForm();
    return res;
  }

  async function logout() {
    const res = await $auth.signOut();
    return res;
  }

  return {
    session,
    email,
    password,
    name,
    resetForm,
    login,
    register,
    logout,
  };
});
