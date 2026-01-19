import { Sidebar } from "@strawberry/ui";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <Sidebar.Trigger className="md:hidden" />
      Hello "/(app)/"!
    </div>
  );
}
