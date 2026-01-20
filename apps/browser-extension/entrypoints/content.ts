import { Readability } from "@mozilla/readability";

export default defineContentScript({
  matches: ["<all_urls>"],
  main() {
    console.log("Strawberry Content Script Loaded");

    browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
      console.log("Message received in content script:", message);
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

      if (message.type === "CAPTURE_FULL_PAGE") {
        console.log(
          "Content script: Received CAPTURE_FULL_PAGE. Forwarding EXECUTE_SNAPSHOT to background...",
        );
        // Forward the request to the background script
        // The background script will see the sender.tab.id, which is what we need
        browser.runtime
          .sendMessage({ type: "EXECUTE_SNAPSHOT" })
          .then((response) => {
            console.log("Content script: Received response from background:", response);
            sendResponse(response);
          })
          .catch((error) => {
            console.error("Content script: Error forwarding message:", error);
            sendResponse({ error: error.message });
          });
        return true; // Async response
      }
    });
  },
});
