import { useState, useEffect } from "react";
import { bookmarkStatuses, type BookmarkStatus } from "./storage";
import { normalizeUrl } from "./url";

// Derive the status type from the storage definition to ensure consistency.
// "idle" is a local state when no data exists in storage.
export type Status = "idle" | BookmarkStatus["status"];

export function useBookmarkStatus(url: string | null) {

  const [status, setStatus] = useState<Status>("idle");

  const [timestamp, setTimestamp] = useState<number | null>(null);

  const [id, setId] = useState<string | undefined>(undefined);



  useEffect(() => {

    if (!url) {

      setStatus("idle");

      return;

    }



    const normalizedUrl = normalizeUrl(url);



    // specific status for this URL

    const updateState = (statuses: Record<string, BookmarkStatus> | null) => {

      const entry = statuses?.[normalizedUrl];

      if (entry) {

        setStatus(entry.status);

        setTimestamp(entry.timestamp);

        setId(entry.id);

      } else {

        setStatus("idle");

        setTimestamp(null);

        setId(undefined);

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

    id,

  };

}
