import { Sidebar } from "@strawberry/ui";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { assertAuthenticated } from "~/modules/auth/guards";
import { ThemeToggle } from "~/modules/themes/toggle";
import Frame from "~icons/iconoir/collage-frame";
import layout from "./layout.css?url";

export const Route = createFileRoute("/(app)")({
  beforeLoad: () => assertAuthenticated(),

  head: () => ({
    links: [{ rel: "stylesheet", href: layout }],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    // <main className="root">
    //   <div className="content">
    <Sidebar.Provider open={false}>
      <AppSidebar />

      <Sidebar.Inset className="overflow-clip border border-border md:rounded-lg md:peer-data-[variant=inset]:shadow-none">
        <div className="relative flex flex-1 flex-col gap-4 p-4 pt-0">
          <Outlet />
        </div>
      </Sidebar.Inset>
    </Sidebar.Provider>
    // {/*<Outlet />*/}
    //   </div>
    // </main>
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
      url: "#",
      icon: Frame,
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
              <Sidebar.MenuButton tooltip={it.title} key={it.title}>
                {/*<Link to={item.url}>*/}
                {it.icon && <it.icon />}
                <span>{it.title}</span>
                {/*</Link>*/}
              </Sidebar.MenuButton>
            ))}
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>

      <Sidebar.Footer>
        {/*<NavUser user={data.user} />*/}

        <ThemeToggle />
      </Sidebar.Footer>
      {/*<Sidebar.Rail />*/}
    </Sidebar.Root>
  );
}
