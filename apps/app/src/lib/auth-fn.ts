import { createStrawberryClient } from "@strawberry/api-sdk";
import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { auth } from "~/modules/auth/server";
import { assertAuthenticated } from "../modules/auth/guards";

const authMiddleware = createMiddleware().server(async (ctx) => {
  const session = await assertAuthenticated();
  const jwt = await auth.api.getToken({ headers: ctx.request.headers });
  const sdk = createStrawberryClient({
    auth: jwt.token,
    baseUrl: import.meta.env["API_URL"] || "http://localhost:8080",
  });

  return ctx.next({ context: { session, token: jwt.token, sdk } });
});

export const createAuthedServerFn = createServerFn().middleware([authMiddleware]);
