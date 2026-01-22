import { useState, useEffect } from "react";
import { browser } from "wxt/browser";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "../../utils/auth-client";
import { sessionToken, bookmarkStatuses } from "../../utils/storage";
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

  const [tags] = useState<string[]>(["AI", "Productivity", "Tools"]);

  useEffect(() => {
    // Refresh session if the token changes (e.g. background script syncs logout)
    const unwatch = sessionToken.watch(async () => {
      await refetch();
    });
    return () => unwatch();
  }, [refetch]);

  // Query for current tab
  const { data: currentTab } = useQuery({
    queryKey: ["currentTab"],
    queryFn: async () => {
      const [tab] = await browser.tabs.query({
        active: true,
        currentWindow: true,
      });
      return tab;
    },
  });

  const currentUrl = currentTab?.url || null;

  // Query for bookmark status (Source of Truth check)
  const { data: isBookmarked, isLoading: isChecking } = useQuery({
    queryKey: ["bookmarkStatus", currentUrl],
    enabled: !!currentUrl && isAuth,
    queryFn: async () => {
      const url = currentUrl!;
      console.log("Checking bookmark status for:", url);

      // 1. PERFORM API CALL
      // In a real scenario, this would be:
      // const res = await fetch(...)
      // const { is_bookmarked } = await res.json()
      // const backendSaysIsSaved = is_bookmarked;
      
      // -- SIMULATION START --
      await new Promise((resolve) => setTimeout(resolve, 400));
      // For now, we simulate the backend response by checking our local storage.
      const currentStorage = await bookmarkStatuses.getValue();
      const backendSaysIsSaved = currentStorage[url]?.status === "saved";
      // -- SIMULATION END --

      // 2. SYNC LOCAL STORAGE (The critical part)
      // We update our local cache to match the backend's "Source of Truth"
      if (backendSaysIsSaved) {
        // Backend says "Saved" -> Ensure local storage matches
        if (currentStorage[url]?.status !== "saved") {
             await bookmarkStatuses.setValue({
                ...currentStorage,
                [url]: { status: "saved", timestamp: Date.now() }
             });
        }
      } else {
        // Backend says "Not Saved" -> If we have it as "saved", we are out of sync!
        // (e.g., user deleted it on another device). Remove it locally.
        if (currentStorage[url]?.status === "saved") {
             const { [url]: _, ...rest } = currentStorage;
             await bookmarkStatuses.setValue(rest);
        }
      }

      return backendSaysIsSaved;
    },
  });

  const handleBookmark = (data: BookmarkData) => {
    console.log("Saving bookmark with data:", data);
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
            isBookmarked={!!isBookmarked}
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
