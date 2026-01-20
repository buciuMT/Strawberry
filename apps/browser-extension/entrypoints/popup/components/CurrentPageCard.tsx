import { Card } from "@strawberry/ui";
import { useState } from "react";
import { PageHeader } from "./current-page-card/PageHeader";
import { AIInsight } from "./current-page-card/AIInsight";
import { TagList } from "./current-page-card/TagList";
import { SaveButton } from "./current-page-card/SaveButton";
import { Readability } from "@mozilla/readability";

interface CurrentPageCardProps {
  isBookmarked: boolean;
  onBookmark: () => void;
  tags: string[];
}

export function CurrentPageCard({
  isBookmarked,
  onBookmark,
  tags,
}: CurrentPageCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Mock data - in a real app these would come from props or a hook
  const pageData = {
    title: "Understanding Context in LLMs",
    url: "example.com/blog/context-llm",
    aiInsight:
      "Large Language Models maintain context through attention mechanisms. This article explores optimization strategies for token windows.",
  };

  const extractPageContent = async () => {
    // 1. Get current tab
    const [tab] = await browser.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab?.id) {
      return null;
    }

    // 2. Extract HTML from the page
    const results = await browser.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => ({
        html: document.documentElement.outerHTML,
        url: window.location.href,
      }),
    });

    const result = results[0]?.result;
    if (!result) {
      return null;
    }

    // 3. Parse with Readability in the popup context
    const doc = new DOMParser().parseFromString(result.html, "text/html");
    const reader = new Readability(doc);
    return reader.parse();
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const article = await extractPageContent();

      if (article) {
        console.log("Article Extracted Successfully:", {
          title: article.title,
          length: article.textContent?.length || 0,
          excerpt: article.excerpt,
        });
        // Here we would send article.content to the Strawberry API
      }
    } catch (error) {
      console.error("Failed to extract content:", error);
    } finally {
      // Simulate network delay for effect
      setTimeout(() => {
        setIsSaving(false);
        onBookmark();
      }, 800);
    }
  };

  return (
    <Card.Root
      className={`relative overflow-hidden border-border/60 p-0 shadow-sm transition-all duration-500 ${isBookmarked ? "bg-linear-to-br from-card to-primary/5 ring-1 ring-primary/20" : "hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"} group animate-scale-in`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle colorful glow effect behind the card */}
      <div
        className={`absolute -inset-1 bg-linear-to-r from-primary/20 to-secondary/20 opacity-0 blur-xl transition-opacity duration-500 ${isHovered && !isBookmarked ? "opacity-30" : ""}`}
      />

      <div className="relative space-y-3.5 bg-card/80 p-3.5 backdrop-blur-[2px]">
        <PageHeader
          title={pageData.title}
          url={pageData.url}
          isBookmarked={isBookmarked}
          isHovered={isHovered}
        />

        <div className="relative min-h-10">
          {isBookmarked ? (
            <div className="animate-slide-up space-y-3">
              <AIInsight content={pageData.aiInsight} />
              <TagList tags={tags} />
            </div>
          ) : (
            <SaveButton onSave={handleSave} isSaving={isSaving} />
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
