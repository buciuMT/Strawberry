import { Badge } from "@strawberry/ui";
import { Tag } from "lucide-react";

interface TagListProps {
  tags: string[];
}

export function TagList({ tags }: TagListProps) {
  return (
    <div className="flex flex-wrap gap-1.5 pt-0.5">
      {tags.map((tag, idx) => (
        <Badge
          key={tag}
          variant="info"
          className="h-5 cursor-pointer border border-transparent bg-secondary/30 px-2 text-[9px] transition-all duration-200 hover:border-primary/20 hover:bg-primary/15 hover:text-primary"
          style={{
            animationDelay: `${idx * 70}ms`,
            animationFillMode: "both",
          }}
        >
          <Tag className="mr-1 h-2 w-2 opacity-60" />
          {tag}
        </Badge>
      ))}
      <Badge
        variant="outline"
        className="h-5 cursor-pointer border-border border-dashed px-2 text-[9px] text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/50 hover:text-foreground"
      >
        + Add
      </Badge>
    </div>
  );
}
