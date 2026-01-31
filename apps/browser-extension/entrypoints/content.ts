import { getPageData } from "single-file-core";

export interface PageData {
  content: string;
  title?: string;
  filename?: string;
  mimeType?: string;
  comment?: string;
  // biome-ignore lint/suspicious/noExplicitAny: stats can have various shapes
  stats?: any;
}

/**
 * Extracts the current page content using single-file-core.
 */
async function extractPageContent(): Promise<PageData> {
  const options = {
    removeScripts: true,
    // removeImports: true,
    // removeVideoSrc: true,
    // compressHTML: true,
    // groupDuplicateImages: true,
    // insertSingleFileComment: false,
  };
  console.log("Extracting page content with options:", options);

  const pageData = (await getPageData(options, {}, document, window)) as PageData;

  if (pageData.content) {
    await lastExtractedArticle.setValue(pageData.content);
  }

  console.log("Extracted page data:", {
    title: pageData.title,
    filename: pageData.filename,
    mimeType: pageData.mimeType,
    contentLength: pageData.content.length,
    // stats: pageData.stats, // Uncomment if stats are needed
  });

  return pageData;
}

// biome-ignore lint/style/noDefaultExport: Content scripts use default export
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
            console.log("Page content extracted:", pageData);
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

        default:
          return false;
      }
    });
  },
});
