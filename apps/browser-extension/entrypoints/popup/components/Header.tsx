import { Button, Avatar } from '@strawberry/ui';
import { Settings } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between px-3 py-2 border-b border-border">
      <div className="flex items-center gap-1.5">
        <div className="text-lg">🍓</div>
        <span className="font-semibold text-base">Strawberry</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Settings className="h-3.5 w-3.5" />
        </Button>
        <Avatar.Root className="h-7 w-7">
          <Avatar.Fallback className="bg-primary/10 text-primary text-[10px]">ST</Avatar.Fallback>
        </Avatar.Root>
      </div>
    </header>
  );
}
