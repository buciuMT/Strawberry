import { createStrawberryClient } from "@strawberry/api-sdk";
import { sessionToken } from "./storage";
import { authClient } from "./auth-client";

// TODO: Replace with actual production domain when deployed
export const AUTH_DOMAINS = [import.meta.env.WXT_APP_URL || "http://localhost:5173"];
// export const COOKIE_NAME = "better-auth.session_token";
export const COOKIE_NAME = "__Secure-better-auth.session_token";
export const API_BASE_URL = import.meta.env.WXT_API_URL || "http://localhost:8080";

export async function createApiClient() {
  const token = await sessionToken.getValue();
  if (!token) {
    throw new Error("No session token found");
  }

  const session = await authClient.getSession();

  if (!session?.data) {
    throw new Error("User is not authenticated");
  }

  const jwtToken = await getJwtToken(token);

  if (!jwtToken) {
    // Fallback: Use session token if JWT retrieval fails?
    // Or throw? Background threw.
    throw new Error("Failed to retrieve JWT token");
  }

  return createStrawberryClient({
    baseUrl: API_BASE_URL,
    auth: jwtToken,
  });
}

async function getJwtToken(sessionToken: string): Promise<string | null> {
  try {
    for (const domain of AUTH_DOMAINS) {
      const response = await fetch(`${domain}/api/auth/token`, {
        method: "GET",
        headers: {
          Cookie: `${COOKIE_NAME}=${sessionToken}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        return data.token;
      }
    }
  } catch (err) {
    console.error("Failed to fetch JWT token:", err);
  }
  return null;
}
