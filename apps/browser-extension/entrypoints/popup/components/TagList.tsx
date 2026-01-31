import { Badge, Input } from "@strawberry/ui";
import { Tag, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface TagListProps {
  initialTags?: string[];
  onAddTag?: (tag: string) => Promise<void>;
  onRemoveTag?: (tag: string) => Promise<void>;
  readOnly?: boolean;
}

export function TagList({
  initialTags = [],
  onAddTag,
  onRemoveTag,
  readOnly = false,
}: TagListProps) {
  const [tags, setTags] = useState<string[]>(initialTags);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTag, setNewTag] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isAddingTag && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAddingTag]);

  useEffect(() => {
    setTags(initialTags);
  }, [initialTags]);

  const handleRemoveTag = async (tagToRemove: string) => {
    if (readOnly) {
      return;
    }
    try {
      if (onRemoveTag) {
        await onRemoveTag(tagToRemove);
      }
      setTags((prev) => prev.filter((t) => t !== tagToRemove));
    } catch (e) {
      console.error("Failed to remove tag", e);
    }
  };

  const handleAddTag = async () => {
    const trimmed = newTag.trim();
    if (trimmed && !tags.includes(trimmed)) {
      try {
        if (onAddTag) {
          await onAddTag(trimmed);
        }
        setTags((prev) => [...prev, trimmed]);
        setNewTag("");
        setIsAddingTag(false);
      } catch (e) {
        console.error("Failed to add tag", e);
      }
    } else {
      // If empty or duplicate, just close input
      if (!trimmed) {
        setIsAddingTag(false);
      }
      setNewTag("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    } else if (e.key === "Escape") {
      setIsAddingTag(false);
      setNewTag("");
    }
  };

  return (
    <div className="flex flex-wrap gap-1.5 pt-0.5">
      {tags.map((tag, idx) => (
        <Badge
          key={tag}
          variant="info"
          className="group/tag h-7 cursor-default border border-transparent bg-secondary/30 px-2.5 text-[13px] transition-all duration-200 hover:border-primary/20 hover:bg-primary/15 hover:text-primary pr-1.5"
          style={{
            animationDelay: `${idx * 70}ms`,
            animationFillMode: "both",
          }}
        >
          <Tag className="mr-1.5 h-3.5 w-3.5 opacity-60" />
          {tag}
          {!readOnly && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveTag(tag);
              }}
              className="ml-1.5 flex h-4 w-4 items-center justify-center rounded-full opacity-0 hover:bg-primary/20 group-hover/tag:opacity-100 focus:opacity-100"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </Badge>
      ))}
      {!readOnly &&
        (isAddingTag ? (
          <div className="h-7 w-28">
            <Input
              ref={inputRef}
              unstyled
              className="h-7 w-full rounded-sm border border-primary/20 bg-background px-1.5 text-[13px] focus:outline-hidden focus:ring-1 focus:ring-primary/50"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (newTag.trim()) {
                  handleAddTag();
                } else {
                  setIsAddingTag(false);
                }
              }}
            />
          </div>
        ) : (
          <Badge
            variant="outline"
            className="h-7 cursor-pointer border-border border-dashed px-2.5 text-[13px] text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/50 hover:text-foreground"
            onClick={() => setIsAddingTag(true)}
          >
            + Add
          </Badge>
        ))}
    </div>
  );
}
