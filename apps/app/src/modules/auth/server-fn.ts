import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { auth } from "~/modules/auth/server";
import { assertAuthenticated } from "./guards";

const authMiddleware = createMiddleware().server(async (ctx) => {
  const session = await assertAuthenticated();
  const jwt = await auth.api.getToken({ headers: ctx.request.headers });

  return ctx.next({ context: { session, token: jwt.token } });
});

export const createAuthServerFn = createServerFn().middleware([authMiddleware]);
