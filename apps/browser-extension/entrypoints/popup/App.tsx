import { useState, useEffect } from "react";
import { browser } from "wxt/browser";
import { useSession } from "../../utils/auth-client";
import { sessionToken } from "../../utils/storage";
import { Header } from "./components/Header";
import {
  CurrentPageCard,
  type BookmarkData,
} from "./components/CurrentPageCard";
import { Footer } from "./components/Footer";
import { NotAuthenticated } from "./components/NotAuthenticated";
import "./style.css";

function App() {
  const { data: session, isPending, refetch } = useSession();
  const isAuth = !!session;

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>(["AI", "Productivity", "Tools"]);

  useEffect(() => {
    // Refresh session if the token changes (e.g. background script syncs logout)
    const unwatch = sessionToken.watch(async () => {
      await refetch();
    });
    return () => unwatch();
  }, [refetch]);

  useEffect(() => {
    const checkBookmarkStatus = async () => {
      if (!isAuth) {
        return;
      }

      setIsChecking(true);
      try {
        const [tab] = await browser.tabs.query({
          active: true,
          currentWindow: true,
        });
        if (tab?.url) {
          setCurrentUrl(tab.url);
          // TODO: Replace with actual API call once SDK is regenerated
          // const { data } = await client.bookmark.check({ url: tab.url });
          // setIsBookmarked(data.is_bookmarked);

          console.log("Checking if url is bookmarked:", tab.url);
          // Simulate network delay
          await new Promise((resolve) => setTimeout(resolve, 600));
          setIsBookmarked(false);
        }
      } catch (error) {
        console.error("Failed to check bookmark status:", error);
      } finally {
        setIsChecking(false);
      }
    };

    checkBookmarkStatus();
  }, [isAuth]);

  const handleBookmark = (data: BookmarkData) => {
    console.log("Saving bookmark with data:", data);
    // Optimistic update handled by CurrentPageCard now via storage
    // setIsBookmarked(true);
  };

  if (isPending || (isAuth && isChecking)) {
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
        {isAuth && currentUrl ? (
          <CurrentPageCard
            isBookmarked={isBookmarked}
            onBookmark={handleBookmark}
            tags={tags}
            url={currentUrl}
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
