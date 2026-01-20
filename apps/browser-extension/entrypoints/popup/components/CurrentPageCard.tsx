import { Button, Card, Badge } from '@strawberry/ui';
import { Bookmark, Sparkles, CheckCircle2, Tag } from 'lucide-react';

interface CurrentPageCardProps {
  isBookmarked: boolean;
  onBookmark: () => void;
  tags: string[];
}

export function CurrentPageCard({ isBookmarked, onBookmark, tags }: CurrentPageCardProps) {
  return (
    <Card.Root className="p-3 space-y-2.5 shadow-sm border-border">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5 overflow-hidden">
          <h3 className="font-medium truncate text-sm leading-tight">
            Understanding Context in LLMs
          </h3>
          <p className="text-[10px] text-muted-foreground truncate">
            https://example.com/blog/context-llm
          </p>
        </div>
        {isBookmarked && (
          <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
        )}
      </div>

      {isBookmarked ? (
        <div className="space-y-2.5 pt-1">
          {/* AI Summary Section */}
          <div className="bg-muted/30 p-2 rounded-md space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-primary">
              <Sparkles className="h-2.5 w-2.5" />
              AI Summary
            </div>
            <p className="text-[10px] text-muted-foreground leading-snug">
              This article discusses how Large Language Models maintain context over long conversations and the strategies used to optimize token usage.
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {tags.map(tag => (
              <Badge key={tag} variant="secondary" className="text-[9px] px-1 h-4.5 cursor-pointer hover:bg-secondary/80">
                <Tag className="h-2 w-2 mr-1" />
                {tag}
              </Badge>
            ))}
            <Badge variant="outline" className="text-[9px] px-1 h-4.5 cursor-pointer border-dashed">
              + Add
            </Badge>
          </div>
        </div>
      ) : (
        <div className="pt-1">
          <Button onClick={onBookmark} size="sm" className="w-full gap-1.5 h-8 text-xs">
            <Bookmark className="h-3.5 w-3.5" />
            Save to Strawberry
          </Button>
        </div>
      )}
    </Card.Root>
  );
}
