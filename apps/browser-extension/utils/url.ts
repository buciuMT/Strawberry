export function normalizeUrl(url: string): string {
  try {
    const parsed = new URL(url);
    // Remove UTM parameters commonly used for tracking
    const params = parsed.searchParams;
    const keys = Array.from(params.keys());
    for (const key of keys) {
      if (key.startsWith("utm_") || key === "ref") {
        params.delete(key);
      }
    }
    // Remove hash
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return url;
  }
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
