// 统一 auth 状态中枢：会话 + 登录/注册表单草稿 + 动作
// Pinia setup store，全应用共享同一份实例
export const useAuthStore = defineStore("auth", () => {
  const { $auth, $session } = useNuxtApp();

  // 会话：来自插件的 SSR 预取 ref（首屏即正确登录态，无闪烁）。
  // 鉴权动作后该 ref 不会自动更新，由 refresh() 统一同步。
  const session = $session;

  // 登录/注册表单草稿：跨页保留，成功或离开时清空
  const identifier = ref(""); // 登录框：用户名或邮箱
  const email = ref("");
  const password = ref("");
  const name = ref("");
  const username = ref("");

  function resetForm() {
    identifier.value = "";
    email.value = "";
    password.value = "";
    name.value = "";
    username.value = "";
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

  // 登录：账号框含 @ 走邮箱登录，否则走用户名登录
  async function login() {
    const id = identifier.value.trim();
    const res = id.includes("@")
      ? await $auth.signIn.email({ email: id, password: password.value })
      : await $auth.signIn.username({ username: id, password: password.value });
    if (!res.error) resetForm();
    return res;
  }

  async function register() {
    const res = await $auth.signUp.email({
      email: email.value,
      password: password.value,
      name: name.value,
      username: username.value,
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
    identifier,
    email,
    password,
    name,
    username,
    resetForm,
    login,
    register,
    logout,
  };
});
