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
    console.log("Removing tag:", tagToRemove);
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
          className="group/tag h-7 cursor-default border border-transparent bg-secondary/30 pl-2.5 pr-1.5 text-[12px] font-medium transition-all duration-200 hover:border-primary/20 hover:bg-primary/15 hover:text-primary animate-in fade-in zoom-in-95 duration-300"
          style={{
            animationDelay: `${idx * 50}ms`,
            animationFillMode: "both",
          }}
        >
          <Tag className="mr-1.5 h-3 w-3 opacity-60" />
          {tag}
          {!readOnly && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveTag(tag);
              }}
              className="ml-1.5 flex h-4 w-4 items-center justify-center rounded-full opacity-40 transition-opacity hover:bg-primary/20 hover:opacity-100 group-hover/tag:opacity-100 focus:opacity-100"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          )}
        </Badge>
      ))}
      {!readOnly &&
        (isAddingTag ? (
          <div className="relative h-7 min-w-[80px] animate-in fade-in zoom-in-95 duration-200">
            <Input
              ref={inputRef}
              unstyled
              className="h-7 w-full rounded-md border border-primary/30 bg-background px-2 text-[12px] shadow-xs ring-offset-background transition-all focus:outline-hidden focus:ring-1 focus:ring-primary/50"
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
            className="h-7 cursor-pointer border-border border-dashed bg-transparent px-2.5 text-[12px] font-medium text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary active:scale-95"
            onClick={() => setIsAddingTag(true)}
          >
            <span className="mr-1 font-bold">+</span> Add Tag
          </Badge>
        ))}
    </div>
  );
}
