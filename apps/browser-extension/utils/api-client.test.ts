import { describe, it, expect, vi, beforeEach } from "vitest";
import { fakeBrowser } from "wxt/testing/fake-browser";
import { createApiClient, API_BASE_URL, COOKIE_NAME } from "./api-client";
import { sessionToken } from "./storage";
import { authClient } from "./auth-client";
import { createStrawberryClient } from "@strawberry/api-sdk";

// 1. Mockuim modulele externe (API SDK și Auth Client)
vi.mock("./auth-client", () => ({
  authClient: {
    getSession: vi.fn(),
  },
}));

vi.mock("@strawberry/api-sdk", () => ({
  createStrawberryClient: vi.fn(),
}));

describe("api-client utils", () => {
  beforeEach(() => {
    // 2. Resetăm browserul fals (sterge cookie-uri, storage, tabs)
    fakeBrowser.reset();
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  it("should throw error if no session token found", async () => {
    // SCENARIU: Nu am pus nimic în storage. E gol by default.
    // Nu e nevoie de mockResolvedValue(null)

    await expect(createApiClient()).rejects.toThrow("No session token found");
  });

  it("should throw error if user is not authenticated", async () => {
    // 3. SETĂM valoarea reală în storage-ul fals
    await sessionToken.setValue("fake-token");

    // Mockuim authClient să zică "nu ești logat"
    vi.mocked(authClient.getSession).mockResolvedValue({
      data: null,
      error: null,
    });

    await expect(createApiClient()).rejects.toThrow("User is not authenticated");
  });

  it("should successfully create an api client when token and session are valid", async () => {
    const fakeSessionToken = "fake-session-token";
    const fakeJwtToken = "fake-jwt-token";

    // 4. Populate storage (The WXT Way)
    await sessionToken.setValue(fakeSessionToken);

    vi.mocked(authClient.getSession).mockResolvedValue({
      data: { user: { id: "1" }, session: { id: "s1" } },
      error: null,
    });

    vi.mocked(global.fetch).mockResolvedValue({
      ok: true,
      json: async () => ({ token: fakeJwtToken }),
    } as Response);

    await createApiClient();

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/auth\/token$/),
      expect.objectContaining({
        method: "GET",
        headers: {
          Cookie: `${COOKIE_NAME}=${fakeSessionToken}`,
        },
      }),
    );

    expect(createStrawberryClient).toHaveBeenCalledWith({
      baseUrl: API_BASE_URL,
      auth: fakeJwtToken,
    });
  });
});
