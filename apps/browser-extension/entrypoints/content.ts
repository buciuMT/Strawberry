import { getPageData } from "single-file-core";

export interface PageData {
  content: string;
  title?: string;
  filename?: string;
  mimeType?: string;
  comment?: string;
  stats?: any;
}

/**
 * Extracts the current page content using single-file-core.
 */
async function extractPageContent(): Promise<PageData> {
  const options = {
    removeScripts: true,
    removeImports: true,
    removeVideoSrc: true,
    compressHTML: true,
    groupDuplicateImages: true,
    insertSingleFileComment: false,
  };

  const pageData = (await getPageData(options, {}, document, window)) as PageData;
  console.log("Extracted page data:", pageData);

  if (pageData.content) {
    await lastExtractedArticle.setValue(pageData.content);
  }

  return pageData;
}

export default defineContentScript({
  matches: ["<all_urls>"],
  main() {
    console.log("Strawberry Content Script Loaded");

    browser.runtime.onMessage.addListener(async (message) => {
      console.log("Message received in content script:", message);

      switch (message.type) {
        case "EXTRACT_CONTENT": {
          try {
            const pageData = await extractPageContent();
            if (pageData.content) {
              console.log("Sending content to background for upload...");
              const response = await browser.runtime.sendMessage({
                type: "UPLOAD_CONTENT",
                payload: {
                  pageData,
                  url: window.location.href,
                  title: pageData.title,
                },
              });

              if (response?.success) {
                console.log("Content successfully uploaded by background script.");
              } else {
                console.error(
                  "Background script failed to upload content:",
                  response?.error,
                );
              }
            }
            return true;
          } catch (error) {
            console.error("Failed to extract or upload content:", error);
            return false;
          }
        }

        case "CAPTURE_FULL_PAGE": {
          console.log("Forwarding CAPTURE_FULL_PAGE to background...");
          try {
            return await browser.runtime.sendMessage({ type: "EXECUTE_SNAPSHOT" });
          } catch (error) {
            console.error("Error forwarding message:", error);
            return { error: (error as Error).message };
          }
        }

        default:
          return false;
      }
    });
  },
});
