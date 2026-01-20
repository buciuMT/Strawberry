import { useState, useEffect } from "react";
import { useSession } from "../../utils/auth-client";
import { sessionToken } from "../../utils/storage";
import { Header } from "./components/Header";
import { CurrentPageCard } from "./components/CurrentPageCard";
import { Footer } from "./components/Footer";
import { NotAuthenticated } from "./components/NotAuthenticated";
import "./style.css";

function App() {
  const { data: session, isPending, refetch } = useSession();
  const isAuth = !!session;

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [tags, setTags] = useState<string[]>(["AI", "Productivity", "Tools"]);

  useEffect(() => {
    // Refresh session if the token changes (e.g. background script syncs logout)
    const unwatch = sessionToken.watch(async () => {
      await refetch();
    });
    return () => unwatch();
  }, [refetch]);

  const handleBookmark = () => {
    setIsBookmarked(true);
    // Logic to save bookmark would go here
  };

  if (isPending) {
    return (
      <div className="flex h-62.5 w-75 flex-col items-center justify-center bg-background bg-dot-pattern text-foreground">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-auto min-h-62.5 w-75 flex-col bg-background bg-dot-pattern text-foreground">
      <Header />

      <main className="flex flex-1 flex-col justify-center p-3">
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

// biome-ignore lint/style/noDefaultExport: This is a component
export default App;
