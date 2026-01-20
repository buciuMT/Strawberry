import { Button } from "@strawberry/ui";
import { ExternalLink, Lock } from "lucide-react";

const WEBSITE_LOGIN_URL = "localhost:5173";

export function NotAuthenticated() {
  const handleOpenWebsite = () => {
    window.open(WEBSITE_LOGIN_URL, "_blank");
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-5 h-full animate-scale-in">
      <div className="relative mb-4 group">
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
        <div className="relative h-12 w-12 bg-background border border-border rounded-xl flex items-center justify-center shadow-sm">
          <div className="text-2xl drop-shadow-sm">🍓</div>
          <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5 border border-border">
            <Lock className="h-3 w-3 text-muted-foreground" />
          </div>
        </div>
      </div>

      <h1 className="text-sm font-bold mb-1.5 text-foreground/90">
        Authentication Required
      </h1>
      <p className="text-[11px] text-muted-foreground mb-5 leading-relaxed max-w-[200px]">
        Connect your Strawberry account to start capturing your knowledge.
      </p>

      <Button
        onClick={handleOpenWebsite}
        size="sm"
        className="w-full gap-2 text-xs font-medium shadow-sm hover:shadow transition-all hover:translate-y-[-1px]"
      >
        <ExternalLink className="h-3.5 w-3.5" />
        Log In to Website
      </Button>
    </div>
  );
}
