import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CurrentPageCard } from './components/CurrentPageCard';
import { Footer } from './components/Footer';
import { NotAuthenticated } from './components/NotAuthenticated';
import './style.css';

function App() {
  // Authentication state is determined by the background script/storage
  // For UI development, we mock it as true. In production, this would use a hook.
  const [isAuthenticated] = useState(true); 
  
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [tags, setTags] = useState<string[]>(['AI', 'Productivity', 'Tools']);

  // Simulate one-click bookmarking on open if not already bookmarked
  useEffect(() => {
    if (isAuthenticated && !isBookmarked) {
       // In a real scenario, check if the current page is already bookmarked
       // If not, trigger save immediately or wait for user action depending on preference.
       // For this "minimal" request, we keep the manual trigger on the card 
       // or we could auto-trigger. I'll keep the card action for clarity.
    }
  }, [isAuthenticated, isBookmarked]);

  const handleBookmark = () => {
    setIsBookmarked(true);
    // Logic to save bookmark would go here
  };

  return (
    <div className="w-[300px] bg-background text-foreground flex flex-col h-auto min-h-[250px] bg-dot-pattern">
      <Header />

      <main className="flex-1 p-3 flex flex-col justify-center">
        {isAuthenticated ? (
          <CurrentPageCard 
            isBookmarked={isBookmarked} 
            onBookmark={handleBookmark} 
            tags={tags} 
          />
        ) : (
          <NotAuthenticated />
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
