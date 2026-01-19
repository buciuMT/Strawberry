import { redirect } from "@tanstack/react-router";
import { createMiddleware, createServerFn } from "@tanstack/react-start";

import { auth } from "./server";

const middleware = createMiddleware().server(async (ctx) => {
  const session = await auth.api.getSession({ headers: ctx.request.headers });
  return ctx.next({ context: { session } });
});

const session = createServerFn({ method: "GET" })
  .middleware([middleware])
  .handler(async (ctx) => ctx.context.session);

export const assertAuthenticated = createServerFn({ method: "GET" }).handler(async () => {
  const s = await session();
  if (!s) {
    throw redirect({ to: "/sign-in" });
  }

  return { session: s };
});

export const assertUnauthenticated = createServerFn({ method: "GET" }).handler(
  async () => {
    const s = await session();
    if (s) {
      throw redirect({ to: "/" });
    }
  },
);
