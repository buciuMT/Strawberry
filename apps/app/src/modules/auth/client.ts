import { passkeyClient } from "@better-auth/passkey/client";
import type { BetterAuthClientOptions } from "better-auth";
import { jwtClient, lastLoginMethodClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

const options = {
  plugins: [jwtClient(), passkeyClient(), lastLoginMethodClient()],
} satisfies BetterAuthClientOptions;

export const authClient: ReturnType<typeof createAuthClient<typeof options>> =
  createAuthClient(options);

export type Session = typeof authClient.$Infer.Session;
export type Passkey = typeof authClient.$Infer.Passkey;
