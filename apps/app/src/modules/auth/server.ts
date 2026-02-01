import { passkey } from "@better-auth/passkey";
import { betterAuth } from "better-auth";
import { jwt, lastLoginMethod } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env["DB_CONN_STRING"],
  }),
  experimental: { joins: true },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: process.env["GITHUB_CLIENT_ID"] as string,
      clientSecret: process.env["GITHUB_CLIENT_SECRET"] as string,
    },
  },

  user: {
    deleteUser: {
      enabled: true,
    },
  },

  plugins: [
    // jwt({ jwt: { audience: "http://localhost:8080", issuer: "http://localhost:5173" } }),
    jwt({
      jwt: {
        audience: import.meta.env["API_URL"] || "http://localhost:8080",
        issuer: import.meta.env["BETTER_AUTH_URL"] || "http://localhost:5173",
      },
    }),
    passkey(),
    lastLoginMethod(),
    tanstackStartCookies(),
  ],
  advanced: { disableOriginCheck: true },

  cookieCache: {
    enabled: true,
    maxAge: 5 * 60,
  },
});
