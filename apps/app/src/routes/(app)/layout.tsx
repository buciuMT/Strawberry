import { Sidebar } from "@strawberry/ui";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

import { assertAuthenticated } from "~/modules/auth/guards";
import { ThemeToggle } from "~/modules/themes/toggle";

import Frame from "~icons/iconoir/collage-frame";
import Settings from "~icons/iconoir/settings";

export const Route = createFileRoute("/(app)")({
  beforeLoad: () => assertAuthenticated(),

  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Sidebar.Provider open={false}>
      <AppSidebar />

      <Sidebar.Inset className="overflow-clip border border-border md:rounded-lg md:peer-data-[variant=inset]:shadow-none">
        <div className="relative flex flex-1 flex-col gap-4 p-4 pt-0">
          <Outlet />
        </div>
      </Sidebar.Inset>
    </Sidebar.Provider>
  );
}

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },

  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: Frame,
      isActive: true,
    },
    {
      title: "Models",
      url: "#",
      icon: Frame,
    },
    {
      title: "Documentation",
      url: "#",
      icon: Frame,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
    },
  ],
};

export function AppSidebar(props: Sidebar.Root.Props) {
  return (
    <Sidebar.Root {...props}>
      <Sidebar.Header className="items-center">
        {/*<TeamSwitcher teams={data.teams} />*/}
      </Sidebar.Header>

      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.Menu>
            {data.navMain.map((it) => (
              <Link to={it.url} key={it.title}>
                <Sidebar.MenuButton tooltip={it.title}>
                  {it.icon && <it.icon />}
                  <span className="sr-only">{it.title}</span>
                </Sidebar.MenuButton>
              </Link>
            ))}
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>

      <Sidebar.Footer>
        <ThemeToggle />
      </Sidebar.Footer>
    </Sidebar.Root>
  );
}
