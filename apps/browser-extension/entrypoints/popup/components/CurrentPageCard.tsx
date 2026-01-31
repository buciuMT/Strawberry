import { Button, Card, AlertDialog } from "@strawberry/ui";
import {
  Bookmark,
  CheckCircle2,
  Loader2,
  ArrowRight,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useBookmarkStatus } from "../../../utils/use-bookmark-status";
import { useApi } from "../../../utils/api-context";
import { bookmarkStatuses } from "../../../utils/storage";
import { browser } from "wxt/browser";
import { TagList } from "./TagList";

interface CurrentPageCardProps {
  isBookmarked: boolean; // Keep for initial state if needed, or rely entirely on hook
  onBookmark: (data: BookmarkData) => void;
  tags: string[];
  url: string;
  title?: string;
}

export interface ExtractedArticle {
  title: string;
  byline: string | null;
  dir: string | null;
  lang: string | null;
  content: string;
  textContent: string;
  length: number;
  excerpt: string | null;
  siteName: string | null;
  publishedTime: string | null;
}

export interface BookmarkData {
  article: ExtractedArticle | string | null;
  mhtml: string | null;
}

export function CurrentPageCard({
  isBookmarked: initialIsBookmarked,
  tags,
  url,
  title,
}: CurrentPageCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [localIsSaving, setLocalIsSaving] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const { status, id } = useBookmarkStatus(url);
  const client = useApi();
  const queryClient = useQueryClient();

  const handleAddTag = async (tag: string) => {
    if (!id || !client) {
      return;
    }
    try {
      const { error } = await client.v1.bookmark.addTag({
        id,
        addTagRequest: { name: tag },
      });
      if (error) {
        throw new Error("Failed to add tag");
      }

      queryClient.invalidateQueries({ queryKey: ["bookmarkStatus", url] });
    } catch (err) {
      console.error("Failed to add tag:", err);
      throw err;
    }
  };

  const handleRemoveTag = async (tag: string) => {
    if (!id || !client) {
      return;
    }
    try {
      const { error } = await client.v1.bookmark.removeTag({
        id,
        name: tag,
      });
      if (error) {
        throw new Error("Failed to remove tag");
      }

      queryClient.invalidateQueries({ queryKey: ["bookmarkStatus", url] });
    } catch (err) {
      console.error("Failed to remove tag:", err);
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!id) {
      console.error("No bookmark ID found for deletion");
      return;
    }
    try {
      if (client) {
        await client.v1.bookmark.delete({ id });
        console.log("API: Delete bookmark", id);
      }

      // Update local storage to simulate deletion and update UI immediately
      const currentStorage = await bookmarkStatuses.getValue();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [url]: _, ...rest } = currentStorage;
      await bookmarkStatuses.setValue(rest);
      setIsDeleted(true);
      queryClient.invalidateQueries({ queryKey: ["bookmarkStatus", url] });
    } catch (e) {
      console.error("Delete failed", e);
    }
  };

  // Reset local loading state when the global status updates to something meaningful.
  // This prevents the "Saving..." state from getting stuck if the background script
  // updates the status to "saved" or "error" while localIsSaving is still true.
  useEffect(() => {
    if (status === "saving" || status === "saved" || status === "error") {
      setLocalIsSaving(false);
    }
    // If status becomes idle (e.g. removed from storage) and we didn't just delete it,
    // we might want to respect that. But for now, isDeleted handles the local action.
  }, [status]);

  // Reset isDeleted if we navigate to a new URL
  useEffect(() => {
    setIsDeleted(false);
  }, [url]);

  // Combine local trigger state with persistent storage state
  // We use local state to show "Saving..." immediately on click before storage updates
  const isSaving = localIsSaving || status === "saving";
  // We consider it saved if:
  // 1. Backend said so initially (initialIsBookmarked) AND we haven't deleted it locally
  // 2. OR storage says "saved" (which means we saved it recently or sync confirmed it)
  const isSaved = !isDeleted && (initialIsBookmarked || status === "saved");
  const isError = status === "error";

  const handleSave = async () => {
    setLocalIsSaving(true);
    setIsDeleted(false); // Reset deleted state if we try to save again
    try {
      const [tab] = await browser.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (tab?.id) {
        console.log("Popup: Sending EXTRACT_CONTENT to tab:", tab.id);

        // We catch errors here to reset local loading state if the message fails immediately
        await browser.tabs
          .sendMessage(tab.id, {
            type: "EXTRACT_CONTENT",
          })
          .catch((err) => {
            console.error("Popup: Failed to send message:", err);
            setLocalIsSaving(false);
          });
      } else {
        setLocalIsSaving(false);
      }
    } catch (error) {
      console.error("Popup: Failed to save:", error);
      setLocalIsSaving(false);
    }
  };

  return (
    <Card.Root
      className={`relative overflow-hidden border-border/60 p-0 shadow-sm transition-all duration-500 ${isSaved ? "bg-linear-to-br from-card to-primary/5 ring-1 ring-primary/20" : "hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"} group animate-scale-in`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle colorful glow effect behind the card */}
      <div
        className={`absolute -inset-1 bg-linear-to-r from-primary/20 to-secondary/20 opacity-0 blur-xl transition-opacity duration-500 ${isHovered && !isSaved ? "opacity-30" : ""}`}
      />

      <div className="relative space-y-3.5 bg-card/80 p-3.5 backdrop-blur-[2px]">
        {/* URL and Title Section */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-1 overflow-hidden">
            <h3 className="truncate font-semibold text-[13px] text-foreground leading-tight tracking-tight">
              {title || url}
            </h3>
            <p className="truncate font-mono text-[10px] text-muted-foreground/70">
              {url.replace(/^https?:\/\//, "")}
            </p>
          </div>
          <div className="flex h-5 w-5 shrink-0 items-center justify-center pt-0.5">
            {isSaved ? (
              <CheckCircle2 className="h-5 w-5 animate-check-pop text-green-500 drop-shadow-md" />
            ) : isError ? (
              <AlertCircle className="h-5 w-5 text-destructive drop-shadow-md" />
            ) : (
              <div
                className={`h-2 w-2 rounded-full border border-border transition-all duration-300 ${isHovered ? "scale-125 border-primary/50 bg-primary/50" : "bg-transparent"}`}
              />
            )}
          </div>
        </div>

        {/* Action / Content Area */}
        <div className="relative min-h-10">
          {isSaved ? (
            <div className="animate-slide-up space-y-3">
              {/* Tags */}
              <TagList
                initialTags={tags}
                onAddTag={handleAddTag}
                onRemoveTag={handleRemoveTag}
              />

              <div className="flex justify-end border-t border-border/40 pt-2">
                <AlertDialog.Root>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="h-6 px-2 text-[13px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    render={<AlertDialog.Trigger />}
                  >
                    <Trash2 className="mr-1.5 h-4 w-4" />
                    Remove
                  </Button>
                  <AlertDialog.Popup className="w-64">
                    <AlertDialog.Header>
                      <AlertDialog.Title className="text-sm">
                        Remove Bookmark?
                      </AlertDialog.Title>
                      <AlertDialog.Description className="text-xs">
                        This will remove this page from your Strawberry
                        bookmarks.
                      </AlertDialog.Description>
                    </AlertDialog.Header>
                    <AlertDialog.Footer variant="bare" className="pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs"
                        render={<AlertDialog.Close />}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={handleDelete}
                        render={<AlertDialog.Close />}
                      >
                        Delete
                      </Button>
                    </AlertDialog.Footer>
                  </AlertDialog.Popup>
                </AlertDialog.Root>
              </div>
            </div>
          ) : (
            <div className="pt-1">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className={`relative h-9 w-full gap-2 overflow-hidden font-semibold text-xs shadow-sm transition-all duration-300 ${isSaving ? "bg-primary/90" : "hover:shadow-md hover:ring-2 hover:ring-primary/20"}
                `}
                data-testid="save-bookmark-button"
              >
                {!isSaving && (
                  <div className="absolute inset-0 animate-shimmer" />
                )}

                {isSaving ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Saving...
                  </>
                ) : isError ? (
                  <>Retry Save</>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5 fill-current opacity-80" />
                    Save to Strawberry
                    <ArrowRight className="ml-0.5 h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Decorative gradient line at the bottom when bookmarked */}
      {isSaved && (
        <div className="h-0.5 w-full animate-slide-up bg-linear-to-r from-transparent via-primary/60 to-transparent" />
      )}
    </Card.Root>
  );
}
