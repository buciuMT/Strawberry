import { ScriptOnce } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import React from "react";
import {
  detectorScript,
  setupPreferredListener,
  storedMode,
  storedPalette,
  storeMode,
  storePalette,
  updatePaletteAttribute,
  updateThemeAttributes,
} from "./store";
import {
  type Mode,
  modes,
  nextTheme,
  type Palette,
  type Resolved,
  systemTheme,
} from "./types";

interface Context {
  palette: Palette;
  setPalette: (palette: Palette) => void;

  resolved: Resolved;
  mode: Mode;
  setMode: (mode: Mode) => void;
  toggle: () => void;
}

const Context = React.createContext<Context | undefined>(undefined);

export namespace ThemeProvider {
  export interface Props {
    children: React.ReactNode;
  }
}
export function ThemeProvider(props: ThemeProvider.Props) {
  const [mode, setMode] = React.useState(storedMode);
  const [palette, setPalette] = React.useState<Palette>(storedPalette);

  React.useEffect(() => {
    if (mode !== modes.auto) {
      return;
    }

    return setupPreferredListener();
  }, [mode]);

  const resolved = mode === modes.auto ? systemTheme() : mode;

  const setMode_ = (mode: Mode) => {
    setMode(mode);
    storeMode(mode);
    updateThemeAttributes(mode);
  };

  const toggle = () => setMode_(nextTheme(mode));

  const setPalette_ = (palette: Palette) => {
    setPalette(palette);
    storePalette(palette);
    updatePaletteAttribute(palette);
  };

  return (
    <Context
      value={{
        palette,
        setPalette: setPalette_,
        resolved,
        mode,
        setMode: setMode_,
        toggle,
      }}
    >
      {/*<ScriptOnce>{detectorScript}</ScriptOnce>*/}
      {props.children}
    </Context>
  );
}

export function use() {
  const context = React.use(Context);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

const getHTMLTheme = createIsomorphicFn()
  .server(() => {})
  .client(() => ({
    "data-theme": document.documentElement.getAttribute("data-theme"),
    "data-theme-auto": document.documentElement.getAttribute("data-theme-auto"),
    "data-palette": document.documentElement.getAttribute("data-palette"),
  }));

export function useHTMLTheme() {
  return getHTMLTheme();
}
