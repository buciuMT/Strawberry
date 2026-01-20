import { Readability } from "@mozilla/readability";

export default defineContentScript({
  matches: ["*://*/*"],
  main() {
    console.log("Strawberry Content Script Loaded");

    browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === "EXTRACT_CONTENT") {
        console.log("Extracting content...");
        
        // Clone the document to avoid modifying the original DOM
        const documentClone = document.cloneNode(true) as Document;
        const reader = new Readability(documentClone);
        const article = reader.parse();

        if (article) {
          console.log("Extracted Article:", article);
          sendResponse({ success: true, article });
        } else {
          console.log("Failed to extract article");
          sendResponse({ success: false, error: "Failed to parse content" });
        }
        
        // Return true to indicate we will send a response asynchronously 
        // (even though we're sending it now, it's good practice)
        return true;
      }
    });
  },
});