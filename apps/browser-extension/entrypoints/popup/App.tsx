import { useState, useEffect } from "react";
import { isAuthenticated } from "../../utils/storage";
import { Header } from "./components/Header";
import { CurrentPageCard } from "./components/CurrentPageCard";
import { Footer } from "./components/Footer";
import { NotAuthenticated } from "./components/NotAuthenticated";
import "./style.css";

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [tags, setTags] = useState<string[]>(["AI", "Productivity", "Tools"]);

  useEffect(() => {
    // Initial check
    isAuthenticated.getValue().then((val) => {
      setIsAuth(val);
      setIsLoading(false);
    });

    // Watch for changes
    const unwatch = isAuthenticated.watch((newValue) => {
      setIsAuth(newValue);
    });

    return () => {
      unwatch();
    };
  }, []);

  const handleBookmark = () => {
    setIsBookmarked(true);
    // Logic to save bookmark would go here
  };

  if (isLoading) {
    return (
      <div className="w-[300px] bg-background text-foreground flex flex-col h-[250px] bg-dot-pattern items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="w-[300px] bg-background text-foreground flex flex-col h-auto min-h-[250px] bg-dot-pattern">
      <Header />

      <main className="flex-1 p-3 flex flex-col justify-center">
        {isAuth ? (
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
