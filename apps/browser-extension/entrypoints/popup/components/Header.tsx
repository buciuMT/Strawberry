import { Button, Avatar } from '@strawberry/ui';
import { Settings } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between px-3 py-2.5 border-b border-border/40 sticky top-0 z-10 glass-header animate-slide-up">
      <div className="flex items-center gap-2 group cursor-default">
        <div className="text-xl transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">🍓</div>
        <span className="font-bold text-base tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Strawberry
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-7 w-7 rounded-full hover:bg-muted/60 transition-colors"
        >
          <Settings className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
        <Avatar.Root className="h-7 w-7 ring-1 ring-border/50 transition-shadow hover:ring-primary/20">
          <Avatar.Fallback className="bg-gradient-to-br from-primary/10 to-primary/5 text-primary text-[10px] font-medium">
            ST
          </Avatar.Fallback>
        </Avatar.Root>
      </div>
    </header>
  );
}