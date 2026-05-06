import { createMiddleware } from "hono/factory";
import { HTTPException } from "hono/http-exception";

/**
 * Verifies a signed JWT cookie and attaches `userId` to the context.
 * TODO: implement JWT verification using JWT_SIGNING_KEY.
 */
export const requireAuth = createMiddleware<{ Variables: { userId: string } }>(async (c, next) => {
  const cookie = c.req.header("cookie") ?? "";
  const match = cookie.match(/anchor_session=([^;]+)/);
  if (!match) {
    throw new HTTPException(401, { message: "unauthorized" });
  }
  // TODO: verify token, set userId from claims
  c.set("userId", "placeholder-user-id");
  await next();
});
