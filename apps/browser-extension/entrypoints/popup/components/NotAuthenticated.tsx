import { Button } from '@strawberry/ui';
import { ExternalLink } from 'lucide-react';

export function NotAuthenticated() {
  const handleOpenWebsite = () => {
    // In a real scenario, you'd get the website URL from config
    window.open('https://yourapp.com/login', '_blank');
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 h-full">
      <div className="mb-2 text-2xl">🍓</div>
      <h1 className="text-lg font-bold mb-1">Please Log In</h1>
      <p className="text-xs text-muted-foreground mb-4">
        To save and manage your bookmarks, please log in to the Strawberry website.
      </p>
      <Button onClick={handleOpenWebsite} size="sm" className="w-full gap-2 text-xs">
        <ExternalLink className="h-3.5 w-3.5" />
        Open Website
      </Button>
    </div>
  );
}
