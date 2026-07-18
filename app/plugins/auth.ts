import { createAuthClient } from "better-auth/vue";
import { usernameClient } from "better-auth/client/plugins";

export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig();
  const authClient = createAuthClient({
    baseURL: config.public.baseUrl || undefined,
    plugins: [usernameClient()],
  });

  const session = useState<typeof authClient.$Infer.Session | null>(
    "auth:session",
    () => null,
  );

  if (import.meta.server) {
    const { data } = await useFetch<typeof session.value>(
      "/api/auth/get-session",
      {
        headers: useRequestHeaders(["cookie"]),
      },
    );
    session.value = data.value ?? null;
  }

  return {
    provide: {
      auth: authClient,
      session,
    },
  };
});
