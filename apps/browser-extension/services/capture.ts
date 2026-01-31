import { bookmarkStatuses } from "../utils/storage";
import { createApiClient } from "../utils/api-client";
import { normalizeUrl } from "../utils/url";
import type { PageData } from "../entrypoints/content";

export interface CapturePayload {
  pageData: PageData;
  url: string;
  title?: string;
}

export async function uploadCapturedContent(payload: CapturePayload) {
  const { pageData, url: rawUrl, title } = payload;
  const url = normalizeUrl(rawUrl);

  try {
    const currentStatuses = await bookmarkStatuses.getValue();
    await bookmarkStatuses.setValue({
      ...currentStatuses,
      [url]: { status: "saving", timestamp: Date.now() },
    });

    const client = await createApiClient();

    console.log(`Requesting presigned URL for: ${title || url}...`);
    const { data: presignedData, error: presignedError } =
      await client.v1.bookmark.createPresigned({
        createBookmarkRequest: {
          bookmark_url: url,
          extension: "html",
        },
      });

    if (presignedError || !presignedData) {
      throw new Error(`Failed to get presigned URL: ${presignedError?.toString()}`);
    }

    console.log("Uploading content to:", presignedData.upload_url);
    const uploadResponse = await fetch(presignedData.upload_url, {
      method: "PUT",
      body: pageData.content,
    });

    if (!uploadResponse.ok) {
      throw new Error(`Failed to upload to S3: ${uploadResponse.statusText}`);
    }

    console.log("Notifying backend of upload...");
    const { error: notifyError } = await client.v1.bookmark.notify({
      notifyUploadRequest: {
        s3_key: presignedData.key,
      },
    });

    if (notifyError) {
      throw new Error(`Failed to notify backend: ${notifyError.toString()}`);
    }

    console.log("Upload and notification successful");

    // Update status to saved
    const statusesAfterUpload = await bookmarkStatuses.getValue();
    await bookmarkStatuses.setValue({
      ...statusesAfterUpload,
      [url]: { status: "saved", timestamp: Date.now() },
    });
  } catch (error) {
    // Update status to error
    const statusesAfterError = await bookmarkStatuses.getValue();
    await bookmarkStatuses.setValue({
      ...statusesAfterError,
      [url]: { status: "error", timestamp: Date.now() },
    });
    throw error;
  }
}
