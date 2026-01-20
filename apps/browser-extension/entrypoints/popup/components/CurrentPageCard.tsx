import { Button, Card, Badge } from "@strawberry/ui";
import {
  Bookmark,
  Sparkles,
  CheckCircle2,
  Tag,
  Loader2,
  ArrowRight,
  Camera,
} from "lucide-react";
import { useState } from "react";

interface CurrentPageCardProps {
  isBookmarked: boolean;
  onBookmark: () => void;
  tags: string[];
}

interface ExtractedArticle {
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

export function CurrentPageCard({
  isBookmarked,
  onBookmark,
  tags,
}: CurrentPageCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const [tab] = await browser.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (tab?.id) {
        console.log("Popup: Sending EXTRACT_CONTENT to tab:", tab.id);
        const article = (await browser.tabs.sendMessage(tab.id, {
          type: "EXTRACT_CONTENT",
        })) as ExtractedArticle | null;

        console.log("Popup: Sending CAPTURE_FULL_PAGE to tab:", tab.id);
        const screenshotResponse = await browser.tabs.sendMessage(tab.id, {
          type: "CAPTURE_FULL_PAGE",
        });

        console.log("Extracted article:", article);
        console.log("MHTML captured:", !!screenshotResponse?.mhtmlDataUrl);
        // TODO: Send to server
        onBookmark();
      }
    } catch (error) {
      console.error("Popup: Failed to save:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleScreenshot = async () => {
    setIsCapturing(true);
    try {
      const [tab] = await browser.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (tab?.id) {
        console.log("Popup: Sending manual CAPTURE_FULL_PAGE to tab:", tab.id);
        const response = await browser.tabs.sendMessage(tab.id, {
          type: "CAPTURE_FULL_PAGE",
        });
        console.log("Manual MHTML captured:", !!response?.mhtmlDataUrl);
        if (response?.mhtmlDataUrl) {
          try {
            // Convert Data URL to Blob
            const res = await fetch(response.mhtmlDataUrl);
            const blob = await res.blob();
            
            console.log("Converted to Blob:", blob);
            
            // Save/Download the Blob
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `capture-${new Date().toISOString()}.mhtml`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          } catch (e) {
            console.error("Failed to process MHTML blob:", e);
          }
        }
      }
    } catch (error) {
      console.error("Popup: Failed to capture screenshot:", error);
    } finally {
      setIsCapturing(false);
    }
  };

  return (
    <Card.Root
      className={`relative overflow-hidden border-border/60 p-0 shadow-sm transition-all duration-500 ${isBookmarked ? "bg-linear-to-br from-card to-primary/5 ring-1 ring-primary/20" : "hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"}animate-scale-in group`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle colorful glow effect behind the card */}
      <div
        className={`absolute -inset-1 bg-linear-to-r from-primary/20 to-secondary/20 opacity-0 blur-xl transition-opacity duration-500 ${isHovered && !isBookmarked ? "opacity-30" : ""}`}
      />

      <div className="relative space-y-3.5 bg-card/80 p-3.5 backdrop-blur-[2px]">
        {/* URL and Title Section */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-1 overflow-hidden">
            <h3 className="truncate font-semibold text-[13px] text-foreground leading-tight tracking-tight">
              Understanding Context in LLMs
            </h3>
            <p className="truncate font-mono text-[10px] text-muted-foreground/70">
              example.com/blog/context-llm
            </p>
          </div>
          <div className="flex h-5 w-5 shrink-0 items-center justify-center pt-0.5">
            {isBookmarked ? (
              <CheckCircle2 className="h-5 w-5 animate-check-pop text-green-500 drop-shadow-md" />
            ) : (
              <div
                className={`h-2 w-2 rounded-full border border-border transition-all duration-300 ${isHovered ? "scale-125 border-primary/50 bg-primary/50" : "bg-transparent"}`}
              />
            )}
          </div>
        </div>

        {/* Action / Content Area */}
        <div className="relative min-h-10">
          {isBookmarked ? (
            <div className="animate-slide-up space-y-3">
              {/* AI Summary Section */}
              <div className="group/summary relative overflow-hidden rounded-lg border border-border/40 bg-linear-to-br from-muted/40 to-muted/10 p-2.5 backdrop-blur-md transition-colors hover:border-primary/20">
                <div className="absolute top-0 right-0 p-1 opacity-0 transition-opacity group-hover/summary:opacity-100">
                  <Sparkles className="h-3 w-3 text-primary/40" />
                </div>

                <div className="mb-1.5 flex items-center gap-1.5 font-bold text-[10px] text-primary/90 uppercase tracking-wider">
                  <Sparkles className="h-2.5 w-2.5" />
                  AI Insight
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Large Language Models maintain context through attention
                  mechanisms. This article explores optimization strategies for
                  token windows.
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {tags.map((tag, idx) => (
                  <Badge
                    key={tag}
                    variant="info"
                    className="h-5 cursor-pointer border border-transparent bg-secondary/30 px-2 text-[9px] transition-all duration-200 hover:border-primary/20 hover:bg-primary/15 hover:text-primary"
                    style={{
                      animationDelay: `${idx * 70}ms`,
                      animationFillMode: "both",
                    }}
                  >
                    <Tag className="mr-1 h-2 w-2 opacity-60" />
                    {tag}
                  </Badge>
                ))}
                <Badge
                  variant="outline"
                  className="h-5 cursor-pointer border-border border-dashed px-2 text-[9px] text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/50 hover:text-foreground"
                >
                  + Add
                </Badge>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 pt-1">
              <Button
                onClick={handleSave}
                disabled={isSaving || isCapturing}
                className={`relative h-9 w-full gap-2 overflow-hidden font-semibold text-xs shadow-sm transition-all duration-300 ${isSaving ? "bg-primary/90" : "hover:shadow-md hover:ring-2 hover:ring-primary/20"}
                `}
              >
                {!isSaving && !isCapturing && (
                  <div className="absolute inset-0 animate-shimmer" />
                )}

                {isSaving ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5 fill-current opacity-80" />
                    Save to Strawberry
                    <ArrowRight className="ml-0.5 h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleScreenshot}
                disabled={isSaving || isCapturing}
                className="h-9 w-full gap-2 text-xs transition-all duration-300 hover:bg-muted/50"
              >
                {isCapturing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Capturing...
                  </>
                ) : (
                  <>
                    <Camera className="h-3.5 w-3.5 opacity-80" />
                    Capture Screenshot
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Decorative gradient line at the bottom when bookmarked */}
      {isBookmarked && (
        <div className="h-0.5 w-full animate-slide-up bg-linear-to-r from-transparent via-primary/60 to-transparent" />
      )}
    </Card.Root>
  );
}
