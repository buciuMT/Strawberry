import { describe, it, expect } from "vitest";
import { normalizeUrl, isValidUrl } from "./url";

describe("url utils", () => {
  describe("normalizeUrl", () => {
    it("should return the same url if clean", () => {
      const url = "https://example.com/page";
      expect(normalizeUrl(url)).toBe(url);
    });

    it("should remove utm parameters", () => {
      const url = "https://example.com/page?utm_source=twitter&utm_medium=social";
      expect(normalizeUrl(url)).toBe("https://example.com/page");
    });

    it("should remove ref parameter", () => {
      const url = "https://example.com/page?ref=producthunt";
      expect(normalizeUrl(url)).toBe("https://example.com/page");
    });

    it("should keep other parameters", () => {
      const url = "https://example.com/search?q=query&utm_source=google";
      expect(normalizeUrl(url)).toBe("https://example.com/search?q=query");
    });

    it("should remove hash", () => {
      const url = "https://example.com/page#section";
      expect(normalizeUrl(url)).toBe("https://example.com/page");
    });

    it("should return invalid url as is", () => {
      const url = "not-a-url";
      expect(normalizeUrl(url)).toBe(url);
    });
  });

  describe("isValidUrl", () => {
    it("should return true for valid http urls", () => {
      expect(isValidUrl("https://google.com")).toBe(true);
      expect(isValidUrl("http://localhost:3000")).toBe(true);
    });

    it("should return false for invalid urls", () => {
      expect(isValidUrl("not-a-url")).toBe(false);
      expect(isValidUrl("/relative/path")).toBe(false);
    });
  });
});
