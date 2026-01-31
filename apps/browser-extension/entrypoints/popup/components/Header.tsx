import { Avatar, Button } from "@strawberry/ui";
import { Settings } from "lucide-react";

interface HeaderProps {
  session: {
    user: {
      name: string;
      image?: string | null;
      email: string;
    };
  } | null;
}

export function Header({ session }: HeaderProps) {
  const user = session?.user;
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "GU";

  return (
    <header className="glass-header sticky top-0 z-10 flex animate-slide-up items-center justify-between border-border/40 border-b px-3 py-2.5">
      <div className="group flex cursor-default items-center gap-2">
        <div className="text-xl transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
          🍓
        </div>
        <span className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text font-bold text-base text-transparent tracking-tight">
          Strawberry
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <a
          href="https://strawberry.buciu.pro/settings"
          target="_blank"
          rel="noreferrer"
          className="inline-flex"
        >
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 cursor-pointer rounded-full transition-colors hover:bg-muted/60"
          >
            <Settings className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
        </a>
        <a
          href="https://strawberry.buciu.pro/settings"
          target="_blank"
          rel="noreferrer"
          className="inline-flex"
        >
          <Avatar.Root className="h-7 w-7 cursor-pointer ring-1 ring-border/50 transition-shadow hover:ring-primary/20">
            {user?.image ? (
              <Avatar.Image
                src={user.image}
                alt={user.name}
                className="h-full w-full object-cover"
              />
            ) : null}
            <Avatar.Fallback className="bg-linear-to-br from-primary/10 to-primary/5 font-medium text-[10px] text-primary">
              {initials}
            </Avatar.Fallback>
          </Avatar.Root>
        </a>
      </div>
    </header>
  );
}
