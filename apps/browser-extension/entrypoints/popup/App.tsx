import { useState, useEffect } from "react";
import { browser } from "wxt/browser";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "../../utils/auth-client";
import { sessionToken, bookmarkStatuses } from "../../utils/storage";
import { useApi } from "../../utils/api-context";
import { Header } from "./components/Header";
import {
  CurrentPageCard,
  type BookmarkData,
} from "./components/CurrentPageCard";
import { NotAuthenticated } from "./components/NotAuthenticated";
import "./style.css";

function App() {
  const { data: session, isPending, refetch } = useSession();
  const client = useApi();
  const isAuth = !!session;

  console.log("Session state in Popup:", session);
  console.log(isAuth);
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

  console.log("Current tab URL:", currentUrl);

  // Query for bookmark status (Source of Truth check)
  const { data: isBookmarked, isLoading: isChecking } = useQuery({
    queryKey: ["bookmarkStatus", currentUrl],
    enabled: !!currentUrl && isAuth && !!client,
    queryFn: async () => {
      if (!currentUrl || !client) {
        return false;
      }
      const url = currentUrl;
      console.log("Checking bookmark status for:", url);

      try {
        // 1. PERFORM API CALL
        const { data, error } = await client.v1.bookmark.check({
          checkBookmarkRequest: {
            bookmark_url: url,
          },
        });

        const backendSaysIsSaved = !!data && !error;

        // 2. SYNC LOCAL STORAGE (The critical part)
        const currentStorage = await bookmarkStatuses.getValue();

        // We update our local cache to match the backend's "Source of Truth"
        if (backendSaysIsSaved) {
          // Backend says "Saved" -> Ensure local storage matches
          // @ts-ignore
          const bookmarkId = data?.id;
          if (
            currentStorage[url]?.status !== "saved" ||
            currentStorage[url]?.id !== bookmarkId
          ) {
            await bookmarkStatuses.setValue({
              ...currentStorage,
              [url]: {
                status: "saved",
                timestamp: Date.now(),
                id: bookmarkId,
              },
            });
          }
        } else {
          // Backend says "Not Saved" -> If we have it as "saved", we are out of sync!
          // (e.g., user deleted it on another device). Remove it locally.
          if (currentStorage[url]?.status === "saved") {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { [url]: _, ...rest } = currentStorage;
            await bookmarkStatuses.setValue(rest);
          }
        }

        return backendSaysIsSaved;
      } catch (err) {
        console.error("Failed to check bookmark status:", err);
        return false;
      }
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
      <Header session={session} />

      <main className="flex flex-1 flex-col justify-center p-3">
        {isAuth && currentUrl ? (
          <CurrentPageCard
            isBookmarked={!!isBookmarked}
            onBookmark={handleBookmark}
            tags={tags}
            url={currentUrl}
            title={currentTab?.title}
          />
        ) : (
          <NotAuthenticated />
        )}
      </main>
    </div>
  );
}

// biome-ignore lint/style/noDefaultExport: This is a component
export default App;
