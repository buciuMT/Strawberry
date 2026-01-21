import { createFileRoute } from "@tanstack/react-router";
import { auth } from "~/modules/auth/server";

export const Route = createFileRoute("/api/auth/token")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const jwt = await auth.api.getToken({ headers: request.headers });
        return new Response(JSON.stringify(jwt), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
        });
      },
    },
  },
});
