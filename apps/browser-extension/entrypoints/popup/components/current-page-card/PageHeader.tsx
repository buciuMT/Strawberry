import { CheckCircle2 } from "lucide-react";

interface PageHeaderProps {
  title: string;
  url: string;
  isBookmarked: boolean;
  isHovered: boolean;
}

export function PageHeader({ title, url, isBookmarked, isHovered }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex-1 space-y-1 overflow-hidden">
        <h3 className="truncate font-semibold text-[13px] text-foreground leading-tight tracking-tight">
          {title}
        </h3>
        <p className="truncate font-mono text-[10px] text-muted-foreground/70">
          {url}
        </p>
      </div>
      <div className="flex h-5 w-5 shrink-0 items-center justify-center pt-0.5">
        {isBookmarked ? (
          <CheckCircle2 className="h-5 w-5 animate-check-pop text-green-500 drop-shadow-md" />
        ) : (
          <div
            className={`h-2 w-2 rounded-full border border-border transition-all duration-300 ${isHovered ? "scale-125 border-primary/50 bg-primary/50" : "bg-transparent"}`}
          />
        )}
      </div>
    </div>
  );
}
