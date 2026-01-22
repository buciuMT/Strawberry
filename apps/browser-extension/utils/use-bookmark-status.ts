import { useState, useEffect } from "react";
import { bookmarkStatuses, type BookmarkStatus } from "./storage";

// Derive the status type from the storage definition to ensure consistency.
// "idle" is a local state when no data exists in storage.
export type Status = "idle" | BookmarkStatus["status"];

export function useBookmarkStatus(url: string | null) {
  const [status, setStatus] = useState<Status>("idle");
  const [timestamp, setTimestamp] = useState<number | null>(null);

  useEffect(() => {
    if (!url) {
      setStatus("idle");
      return;
    }

    // specific status for this URL
    const updateState = (statuses: Record<string, BookmarkStatus> | null) => {
      const entry = statuses?.[url];
      if (entry) {
        setStatus(entry.status);
        setTimestamp(entry.timestamp);
      } else {
        setStatus("idle");
        setTimestamp(null);
      }
    };

    // Initial fetch
    bookmarkStatuses.getValue().then(updateState);

    // Watch for changes
    const unwatch = bookmarkStatuses.watch(updateState);

    return () => {
      unwatch();
    };
  }, [url]);

  return {
    status,
    timestamp,
  };
}