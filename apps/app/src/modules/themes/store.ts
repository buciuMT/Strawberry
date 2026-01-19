import { createClientOnlyFn, createIsomorphicFn } from "@tanstack/react-start";
import * as v from "valibot";

import {
  type Mode,
  modeSchema,
  modes,
  type Palette,
  paletteSchema,
  palettes,
  systemTheme,
} from "./types";

const THEME_KEY = "theme";
const PALETTE_KEY = "palette";

export const storedPalette = createIsomorphicFn()
  .server(() => palettes.coffee)
  .client(() => {
    try {
      const storedPalette = localStorage.getItem(PALETTE_KEY);
      return v.parse(paletteSchema, storedPalette);
    } catch {
      return palettes.coffee;
    }
  });

export const storePalette = createClientOnlyFn((theme: Palette) => {
  try {
    const parsedPalette = v.parse(paletteSchema, theme);
    localStorage.setItem(PALETTE_KEY, parsedPalette);
  } catch {
    console.error("Failed to set theme palette");
  }
});

export const updatePaletteAttribute = createClientOnlyFn((palette: Palette) => {
  const root = document.documentElement;
  root.removeAttribute("data-palette");
  root.setAttribute("data-palette", palette);
});

export const storedMode = createIsomorphicFn()
  .server(() => modes.auto)
  .client(() => {
    try {
      const storedTheme = localStorage.getItem(THEME_KEY);
      return v.parse(modeSchema, storedTheme);
    } catch {
      return modes.auto;
    }
  });

export const storeMode = createClientOnlyFn((theme: Mode) => {
  try {
    const parsedTheme = v.parse(modeSchema, theme);
    localStorage.setItem(THEME_KEY, parsedTheme);
  } catch {
    console.error("Failed to set theme mode");
  }
});

export const updateThemeAttributes = createClientOnlyFn((mode: Mode) => {
  const root = document.documentElement;
  root.removeAttribute("data-theme");
  root.removeAttribute("data-theme-auto");

  const next = mode === modes.auto ? systemTheme() : mode;
  root.setAttribute("data-theme", next);

  if (mode === modes.auto) {
    root.setAttribute("data-theme-auto", "");
  }
});

export const setupPreferredListener = createClientOnlyFn(() => {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handler = () => updateThemeAttributes(modes.auto);

  mediaQuery.addEventListener("change", handler);
  return () => mediaQuery.removeEventListener("change", handler);
});

export const detectorScript = (() => {
  function themeFn() {
    try {
      const storedPalette = localStorage.getItem("palette") || "strawberry";
      const validPalette = [
        "coffee",
        "strawberry",
        "blueberry",
        "raspberry",
        "blackberry",
        "cloudberry",
        "gooseberry",
      ].includes(storedPalette)
        ? storedPalette
        : "strawberry";
      document.documentElement.setAttribute("data-palette", validPalette);
    } catch {
      document.documentElement.setAttribute("data-palette", "strawberry");
    }

    try {
      const storedTheme = localStorage.getItem("theme") || "auto";
      const validTheme = ["light", "dark", "auto"].includes(storedTheme)
        ? storedTheme
        : "auto";

      if (validTheme === "auto") {
        const autoTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
        document.documentElement.setAttribute("data-theme-auto", "");
        document.documentElement.setAttribute("data-theme", autoTheme);
      } else {
        document.documentElement.setAttribute("data-theme", validTheme);
      }
    } catch {
      const autoTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      document.documentElement.setAttribute("data-theme-auto", "");
      document.documentElement.setAttribute("data-theme", autoTheme);
    }
  }
  return `(${themeFn.toString()})();`;
})();
