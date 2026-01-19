import { createFileRoute } from "@tanstack/react-router";
import { GoAPITest } from "~/components/api-test";
import { AuthStatus } from "~/components/auth-status";

export const Route = createFileRoute("/(app)/misc/api-test")({
  component: RouteComponent,
});

function RouteComponent() {
  const ctx = Route.useRouteContext();
  const navigate = Route.useNavigate();

  return (
    <div>
      <AuthStatus session={ctx.session} onSignOut={() => navigate({ to: "/" })} />

      <GoAPITest session={ctx.session} />
    </div>
  );
}
