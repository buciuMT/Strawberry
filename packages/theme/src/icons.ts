import type { Options } from "unplugin-icons";
import unicons from "unplugin-icons/vite";

export function icons(options?: Options) {
  return unicons({
    compiler: "jsx",
    jsx: "react",
    iconCustomizer: (_, __, props) => {
      props["data-slot"] = "icon";
    },
    ...(options ?? {}),
  }) as any;
}
