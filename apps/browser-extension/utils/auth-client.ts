import { createAuthClient } from "better-auth/react";
import { jwtClient, lastLoginMethodClient } from "better-auth/client/plugins";
import { passkeyClient } from "@better-auth/passkey/client";
import { sessionToken } from "./storage";

// TODO: Pull this from environment variables or configuration
const BASE_URL = import.meta.env.WXT_APP_URL || "localhost:5173";

export const authClient = createAuthClient({
  baseURL: BASE_URL,
  plugins: [jwtClient(), passkeyClient(), lastLoginMethodClient()],
  fetchOptions: {
    onRequest: async (request) => {
      const token = await sessionToken.getValue();
      if (token) {
        request.headers.set("Authorization", `Bearer ${token}`);
      }
    },
  },
});

export const { useSession, signIn, signOut, signUp } = authClient;
