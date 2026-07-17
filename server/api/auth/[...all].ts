import { toWebRequest } from "h3";
import { getAuth } from "../../utils/auth";

export default defineEventHandler((event) => {
  const env = event.context.cloudflare.env;
  return getAuth(env).handler(toWebRequest(event));
});
