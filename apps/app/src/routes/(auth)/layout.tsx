import { Heading } from "@strawberry/ui";
import { createFileRoute, Outlet } from "@tanstack/react-router";

import { assertUnauthenticated } from "~/modules/auth/guards";
import { ThemeToggle } from "~/modules/themes/toggle";

export const Route = createFileRoute("/(auth)")({
  beforeLoad: () => assertUnauthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="grid size-full grid-cols-[[gutter-start]calc(var(--spacing)*var(--gutter))_[content-start]minmax(0,1fr)_[gutter-end]calc(var(--spacing)*var(--gutter))] grid-rows-[auto_1fr] pt-[--spacing(var(--gutter))] [--gutter:4] *:col-start-2 xl:mx-auto lg:[--gutter:6]">
      <header className="flex items-center justify-between">
        <Heading font="mono" size="lg" weight="plus" variant="contrast" render={<span />}>
          Strawberry
        </Heading>

        <ThemeToggle />
      </header>

      <div className="flex items-center justify-center overflow-auto">
        <Outlet />
      </div>
    </main>
  );
}
