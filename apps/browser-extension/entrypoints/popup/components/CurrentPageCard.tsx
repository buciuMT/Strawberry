import { Button, Card, Badge } from '@strawberry/ui';
import { Bookmark, Sparkles, CheckCircle2, Tag, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface CurrentPageCardProps {
  isBookmarked: boolean;
  onBookmark: () => void;
  tags: string[];
}

export function CurrentPageCard({ isBookmarked, onBookmark, tags }: CurrentPageCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate network delay for effect
    setTimeout(() => {
      setIsSaving(false);
      onBookmark();
    }, 600);
  };

  return (
    <Card.Root 
      className={`
        p-0 overflow-hidden shadow-sm border-border/60 transition-all duration-300
        ${isBookmarked ? 'ring-1 ring-primary/10 bg-gradient-to-b from-card to-card/50' : 'hover:border-primary/20 hover:shadow-md'}
        animate-scale-in
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="p-3.5 space-y-3">
        {/* URL and Title Section */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 overflow-hidden flex-1">
            <h3 className="font-semibold truncate text-sm leading-tight text-foreground/90">
              Understanding Context in LLMs
            </h3>
            <p className="text-[10px] text-muted-foreground/80 truncate font-mono">
              example.com/blog/context-llm
            </p>
          </div>
          <div className="shrink-0 pt-0.5 h-5 w-5 flex items-center justify-center">
             {isBookmarked ? (
               <CheckCircle2 className="h-5 w-5 text-green-500 animate-check-pop drop-shadow-sm" />
             ) : (
               <div className={`h-2 w-2 rounded-full bg-border transition-colors duration-300 ${isHovered ? 'bg-primary/40' : ''}`} />
             )}
          </div>
        </div>

        {/* Action / Content Area */}
        <div className="relative">
          {isBookmarked ? (
            <div className="space-y-3 animate-slide-up">
              {/* AI Summary Section */}
              <div className="bg-muted/30 p-2.5 rounded-lg border border-border/40 space-y-1.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-primary/90 uppercase tracking-wider">
                  <Sparkles className="h-2.5 w-2.5" />
                  AI Insight
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Large Language Models maintain context through attention mechanisms. This article explores optimization strategies for token windows.
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {tags.map((tag, idx) => (
                  <Badge 
                    key={tag} 
                    variant="secondary" 
                    className="
                      text-[9px] px-2 h-5 cursor-pointer 
                      hover:bg-primary/10 hover:text-primary transition-colors duration-200
                      border-transparent hover:border-primary/20 border
                    "
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <Tag className="h-2 w-2 mr-1 opacity-70" />
                    {tag}
                  </Badge>
                ))}
                <Badge 
                  variant="outline" 
                  className="
                    text-[9px] px-2 h-5 cursor-pointer border-dashed border-muted-foreground/30 
                    text-muted-foreground hover:text-foreground hover:border-foreground/50 transition-colors
                  "
                >
                  + Add
                </Badge>
              </div>
            </div>
          ) : (
            <div className="pt-1">
              <Button 
                onClick={handleSave} 
                disabled={isSaving}
                className={`
                  w-full gap-2 h-9 text-xs font-medium shadow-sm transition-all duration-300
                  ${isSaving ? 'opacity-90' : 'hover:translate-y-[-1px] hover:shadow-md'}
                `}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5" />
                    Save to Strawberry
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
      
      {/* Decorative gradient line at the bottom when bookmarked */}
      {isBookmarked && (
        <div className="h-0.5 w-full bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 animate-slide-up" />
      )}
    </Card.Root>
  );
}