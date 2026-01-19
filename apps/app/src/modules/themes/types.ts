import { objectKeys } from "@strawberry/utils";
import { createClientOnlyFn, createIsomorphicFn } from "@tanstack/react-start";
import * as v from "valibot";

import Moon from "~icons/iconoir/half-moon";
import Laptop from "~icons/iconoir/laptop";
import Sun from "~icons/iconoir/sun-light";

export const modes = { light: "light", dark: "dark", auto: "auto" } as const;
export const modesOptions = {
  [modes.light]: { label: "Light", value: modes.light, icon: Sun },
  [modes.dark]: { label: "Dark", value: modes.dark, icon: Moon },
  [modes.auto]: { label: "Auto", value: modes.auto, icon: Laptop },
} as const;
export const modeSchema = v.picklist(objectKeys(modes));
export type Mode = v.InferOutput<typeof modeSchema>;

const resolvedThemes = { light: "light", dark: "dark" } as const;
const resolvedThemeSchema = v.picklist(objectKeys(resolvedThemes));
export type Resolved = v.InferOutput<typeof resolvedThemeSchema>;

export const systemTheme = createIsomorphicFn()
  .server(() => resolvedThemes.light)
  .client(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? resolvedThemes.dark
      : resolvedThemes.light,
  );

export const nextTheme = createClientOnlyFn((current: Mode) => {
  const themes: Mode[] =
    systemTheme() === modes.dark
      ? [modes.auto, modes.light, modes.dark]
      : [modes.auto, modes.dark, modes.light];
  return themes[(themes.indexOf(current) + 1) % themes.length] as Mode;
});

export const palettes = {
  coffee: "coffee",
  strawberry: "strawberry",
  blueberry: "blueberry",
  raspberry: "raspberry",
  blackberry: "blackberry",
  cloudberry: "cloudberry",
  gooseberry: "gooseberry",
} as const;
export const palettesOptions = {
  [palettes.coffee]: { label: "Coffee", value: palettes.coffee },
  [palettes.strawberry]: { label: "Strawberry", value: palettes.strawberry },
  [palettes.blueberry]: { label: "Blueberry", value: palettes.blueberry },
  [palettes.raspberry]: { label: "Raspberry", value: palettes.raspberry },
  [palettes.blackberry]: { label: "Blackberry", value: palettes.blackberry },
  [palettes.cloudberry]: { label: "Cloudberry", value: palettes.cloudberry },
  [palettes.gooseberry]: { label: "Gooseberry", value: palettes.gooseberry },
} as const;
export const paletteSchema = v.picklist(objectKeys(palettes));
export type Palette = v.InferOutput<typeof paletteSchema>;
