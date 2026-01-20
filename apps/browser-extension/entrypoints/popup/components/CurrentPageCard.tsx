import { Button, Card, Badge } from '@strawberry/ui';
import { Bookmark, Sparkles, CheckCircle2, Tag, Loader2, ArrowRight } from 'lucide-react';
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
    }, 800);
  };

  return (
    <Card.Root 
      className={`
        relative p-0 overflow-hidden shadow-sm border-border/60 transition-all duration-500
        ${isBookmarked ? 'ring-1 ring-primary/20 bg-gradient-to-br from-card to-primary/5' : 'hover:border-primary/30 hover:shadow-lg hover:-translate-y-0.5'}
        animate-scale-in group
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle colorful glow effect behind the card */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl opacity-0 transition-opacity duration-500 ${isHovered && !isBookmarked ? 'opacity-30' : ''}`} />
      
      <div className="relative p-3.5 space-y-3.5 bg-card/80 backdrop-blur-[2px]">
        {/* URL and Title Section */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 overflow-hidden flex-1">
            <h3 className="font-semibold truncate text-[13px] leading-tight text-foreground tracking-tight">
              Understanding Context in LLMs
            </h3>
            <p className="text-[10px] text-muted-foreground/70 truncate font-mono">
              example.com/blog/context-llm
            </p>
          </div>
          <div className="shrink-0 pt-0.5 h-5 w-5 flex items-center justify-center">
             {isBookmarked ? (
               <CheckCircle2 className="h-5 w-5 text-green-500 animate-check-pop drop-shadow-md" />
             ) : (
               <div className={`h-2 w-2 rounded-full border border-border transition-all duration-300 ${isHovered ? 'bg-primary/50 border-primary/50 scale-125' : 'bg-transparent'}`} />
             )}
          </div>
        </div>

        {/* Action / Content Area */}
        <div className="relative min-h-[40px]">
          {isBookmarked ? (
            <div className="space-y-3 animate-slide-up">
              {/* AI Summary Section */}
              <div className="relative bg-gradient-to-br from-muted/40 to-muted/10 p-2.5 rounded-lg border border-border/40 backdrop-blur-md overflow-hidden group/summary hover:border-primary/20 transition-colors">
                <div className="absolute top-0 right-0 p-1 opacity-0 group-hover/summary:opacity-100 transition-opacity">
                   <Sparkles className="h-3 w-3 text-primary/40" />
                </div>
                
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary/90 uppercase tracking-wider mb-1.5">
                  <Sparkles className="h-2.5 w-2.5" />
                  AI Insight
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Large Language Models maintain context through attention mechanisms. This article explores optimization strategies for token windows.
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {tags.map((tag, idx) => (
                  <Badge 
                    key={tag} 
                    variant="secondary" 
                    className="
                      text-[9px] px-2 h-5 cursor-pointer 
                      bg-secondary/30 hover:bg-primary/15 hover:text-primary transition-all duration-200
                      border-transparent hover:border-primary/20 border
                    "
                    style={{ animationDelay: `${idx * 70}ms`, animationFillMode: 'both' }}
                  >
                    <Tag className="h-2 w-2 mr-1 opacity-60" />
                    {tag}
                  </Badge>
                ))}
                <Badge 
                  variant="outline" 
                  className="
                    text-[9px] px-2 h-5 cursor-pointer border-dashed border-border 
                    text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors
                    hover:bg-muted/50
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
                  relative w-full gap-2 h-9 text-xs font-semibold shadow-sm transition-all duration-300 overflow-hidden
                  ${isSaving ? 'bg-primary/90' : 'hover:shadow-md hover:ring-2 hover:ring-primary/20'}
                `}
              >
                {!isSaving && <div className="absolute inset-0 animate-shimmer" />}
                
                {isSaving ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Saving to Archive...
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5 fill-current opacity-80" />
                    Save to Strawberry
                    <ArrowRight className="h-3 w-3 ml-0.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
      
      {/* Decorative gradient line at the bottom when bookmarked */}
      {isBookmarked && (
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-slide-up" />
      )}
    </Card.Root>
  );
}
