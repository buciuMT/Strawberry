import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { fakeBrowser } from "wxt/testing/fake-browser";
import { useBookmarkStatus } from "./use-bookmark-status";
import { bookmarkStatuses, type BookmarkStatus } from "./storage";
import { normalizeUrl } from "./url";

// Mockuim doar logica de normalizare URL
vi.mock("./url", () => ({
  normalizeUrl: vi.fn((url) => url),
}));

describe("useBookmarkStatus Integration", () => {
  const mockUrl = "https://example.com/page";

  beforeEach(() => {
    // 1. Resetăm browser-ul fals (WXT Storage in-memory)
    fakeBrowser.reset();
    vi.clearAllMocks();

    // Configurare simplă: URL-ul rămâne neschimbat
    vi.mocked(normalizeUrl).mockImplementation((u) => u);
  });

  it("should return 'idle' when storage is empty", async () => {
    const { result } = renderHook(() => useBookmarkStatus(mockUrl));

    // Storage-ul e gol by default ({}), deci nu găsește URL-ul
    expect(result.current.status).toBe("idle");
    expect(result.current.timestamp).toBeNull();
  });

  it("should return correct status from storage on mount", async () => {
    const timestamp = 1600000000;

    // 2. Populăm storage-ul conform definiției tale (Record<string, Status>)
    const initialData: Record<string, BookmarkStatus> = {
      [mockUrl]: { status: "saved", timestamp },
    };
    await bookmarkStatuses.setValue(initialData);

    const { result } = renderHook(() => useBookmarkStatus(mockUrl));

    // 3. Așteptăm citirea asincronă
    await waitFor(() => {
      expect(result.current.status).toBe("saved");
      expect(result.current.timestamp).toBe(timestamp);
    });
  });

  it("should handle multiple URLs in storage independently", async () => {
    const urlA = "https://a.com";
    const urlB = "https://b.com";

    // Populăm storage-ul cu două intrări
    await bookmarkStatuses.setValue({
      [urlA]: { status: "saved", timestamp: 100 },
      [urlB]: { status: "saving", timestamp: 200 },
    });

    // Inițializăm hook-ul pentru URL A
    const { result } = renderHook(() => useBookmarkStatus(urlA));

    await waitFor(() => {
      expect(result.current.status).toBe("saved");
    });

    // Verificăm că nu se încurcă cu URL B
    const { result: resultB } = renderHook(() => useBookmarkStatus(urlB));

    await waitFor(() => {
      expect(resultB.current.status).toBe("saving");
    });
  });

  it("should reset to 'idle' if the key is removed from storage map", async () => {
    // Setup: URL există
    await bookmarkStatuses.setValue({
      [mockUrl]: { status: "saved", timestamp: 123 },
    });

    const { result } = renderHook(() => useBookmarkStatus(mockUrl));
    await waitFor(() => expect(result.current.status).toBe("saved"));

    // Action: Ștergem cheia din obiect (simulăm un remove)
    await bookmarkStatuses.setValue({}); // Setăm obiect gol

    // Assert: Hook-ul trebuie să revină la idle
    await waitFor(() => {
      expect(result.current.status).toBe("idle");
      expect(result.current.timestamp).toBeNull();
    });
  });
});
