import { isProbablyReaderable, Readability } from "@mozilla/readability";

export default defineContentScript({
  matches: ["<all_urls>"],
  main() {
    console.log("Strawberry Content Script Loaded");

    browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "EXTRACT_CONTENT") {
        try {
          const documentClone = document.cloneNode(true) as Document;
          const reader = new Readability(documentClone, {
            charThreshold: 0,
            keepClasses: false,
          });
          const article = reader.parse();
          sendResponse(article);
        } catch (error) {
          console.error("Failed to extract content:", error);
          sendResponse(null);
        }
      }
    });
  },
});
