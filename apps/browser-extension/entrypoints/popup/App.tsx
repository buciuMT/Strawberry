import { useState, useEffect } from "react";
import { useSession, authClient } from "../../utils/auth-client";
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
