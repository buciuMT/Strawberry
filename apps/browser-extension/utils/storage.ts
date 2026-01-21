import { storage } from "#imports";

export const isAuthenticated = storage.defineItem<boolean>("local:isAuthenticated", {
  fallback: false,
});

export const sessionToken = storage.defineItem<string | null>("local:token", {
  fallback: null,
});

export const lastExtractedArticle = storage.defineItem<string | null>(
  "local:lastExtractedArticle",
  {
    fallback: null,
  },
);
