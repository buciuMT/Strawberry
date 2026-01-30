import { describe, it, expect, vi, beforeEach } from "vitest";
import { fakeBrowser } from "wxt/testing/fake-browser"; // <--- CHEIA
import { uploadCapturedContent, type CapturePayload } from "./capture";
import { bookmarkStatuses } from "../utils/storage";
import { createApiClient } from "../utils/api-client";
import { normalizeUrl } from "../utils/url";

// 1. Mockuim dependențele externe (dar NU storage-ul!)
vi.mock("../utils/api-client", () => ({
  createApiClient: vi.fn(),
}));

vi.mock("../utils/url", () => ({
  // Implementare simplă fake pentru test
  normalizeUrl: vi.fn((url) => url.split("?")[0]),
}));

describe("uploadCapturedContent Logic", () => {
  const mockPayload: CapturePayload = {
    pageData: { content: "<html></html>" },
    url: "https://example.com",
    title: "Example",
  };

  const mockPresignedData = {
    upload_url: "https://s3.fake/upload",
    key: "s3-key-123",
  };

  // 2. Creăm un Mock Client care seamănă cu SDK-ul real
  const mockClient = {
    v1: {
      bookmark: {
        createPresigned: vi.fn(),
        notify: vi.fn(),
      },
    },
  };

  beforeEach(() => {
    // 3. Resetăm totul (inclusiv storage-ul WXT)
    fakeBrowser.reset();
    vi.clearAllMocks();

    // Injectăm mock-ul clientului API
    vi.mocked(createApiClient).mockResolvedValue(mockClient as any);

    // Mockuim fetch-ul global pentru upload-ul S3
    global.fetch = vi.fn();
  });

  it("should successfully upload content and update status in storage", async () => {
    // ARRANGE
    mockClient.v1.bookmark.createPresigned.mockResolvedValue({
      data: mockPresignedData,
      error: null,
    });
    vi.mocked(global.fetch).mockResolvedValue({ ok: true } as Response);
    mockClient.v1.bookmark.notify.mockResolvedValue({ error: null });

    // ACT
    await uploadCapturedContent(mockPayload);

    // ASSERT (Verificăm starea în storage-ul real, nu spy-uri!)
    const allStatuses = await bookmarkStatuses.getValue();
    const status = allStatuses?.[mockPayload.url];

    // Trebuie să fie "saved" la final
    expect(status).toBeDefined();
    expect(status?.status).toBe("saved");

    // Verificăm dacă a trecut prin pașii API corecți
    expect(mockClient.v1.bookmark.createPresigned).toHaveBeenCalledWith({
      createBookmarkRequest: {
        bookmark_url: mockPayload.url,
        extension: "html",
      },
    });

    expect(mockClient.v1.bookmark.notify).toHaveBeenCalledWith({
      notifyUploadRequest: { s3_key: mockPresignedData.key },
    });
  });

  it("should set error status in storage when S3 upload fails", async () => {
    // ARRANGE
    mockClient.v1.bookmark.createPresigned.mockResolvedValue({
      data: mockPresignedData,
      error: null,
    });

    // Simulăm eroare la upload S3
    vi.mocked(global.fetch).mockResolvedValue({
      ok: false,
      statusText: "Forbidden",
    } as Response);

    // ACT & ASSERT
    await expect(uploadCapturedContent(mockPayload)).rejects.toThrow(
      "Failed to upload to S3",
    );

    // ASSERT STORAGE
    const allStatuses = await bookmarkStatuses.getValue();
    const status = allStatuses?.[mockPayload.url];

    expect(status?.status).toBe("error");
  });

  it("should use normalized URL for storage keys", async () => {
    const dirtyUrl = "https://example.com?utm_source=fb";
    const cleanUrl = "https://example.com";

    // Setup success flow
    mockClient.v1.bookmark.createPresigned.mockResolvedValue({
      data: mockPresignedData,
      error: null,
    });
    vi.mocked(global.fetch).mockResolvedValue({ ok: true } as Response);
    mockClient.v1.bookmark.notify.mockResolvedValue({ error: null });

    await uploadCapturedContent({ ...mockPayload, url: dirtyUrl });

    // Verificăm că normalizeUrl a fost apelat
    expect(normalizeUrl).toHaveBeenCalledWith(dirtyUrl);

    // Verificăm că în storage cheia este URL-ul CURAT
    const allStatuses = await bookmarkStatuses.getValue();

    expect(allStatuses).toHaveProperty(cleanUrl); // Aici e cheia
    expect(allStatuses).not.toHaveProperty(dirtyUrl); // Nu vrem gunoi în storage
    expect(allStatuses?.[cleanUrl].status).toBe("saved");
  });
});
