import { mergeProps } from "@base-ui/react";
import type React from "react";

export namespace Kbd {
  export interface Props extends React.ComponentProps<"kbd"> {}
}
export function Kbd(props: Kbd.Props) {
  return (
    <kbd {...mergeProps({ className: "strawberry-kbd", "data-slot": "kbd" }, props)} />
  );
}
