import { getAuth } from "../utils/auth";

export default defineEventHandler(async (event) => {
  const env = event.context.cloudflare.env;
  const session = await getAuth(env).api.getSession({ headers: event.headers });
  if (!session) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }
  return { user: session.user };
});
