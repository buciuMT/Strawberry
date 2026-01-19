import { Heading } from "@strawberry/ui";
import { createFileRoute, Outlet } from "@tanstack/react-router";

import { assertUnauthenticated } from "~/modules/auth/guards";
import { ThemeToggle } from "~/modules/themes/toggle";

import layout from "./layout.css?url";

export const Route = createFileRoute("/(auth)")({
  beforeLoad: () => assertUnauthenticated(),

  head: () => ({
    links: [{ rel: "stylesheet", href: layout }],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="root">
      <header className="flex items-center justify-between">
        <Heading font="mono" size="lg" weight="plus" variant="contrast" render={<span />}>
          Strawberry
        </Heading>

        <ThemeToggle />
      </header>

      <div className="content">
        <Outlet />
      </div>
    </main>
  );
}
