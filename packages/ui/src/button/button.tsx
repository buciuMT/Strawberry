import { mergeProps, useRender } from "@base-ui/react";

export namespace Button {
  export interface Variant {
    variant: "normal" | "outline" | "secondary" | "destructive" | "ghost" | "link";
    size: "xs" | "sm" | "md" | "lg" | "xl";
    square: boolean;
  }
  export interface Props extends useRender.ComponentProps<"button">, Partial<Variant> {}
}
export function Button({ variant, size, square, render, ...props }: Button.Props) {
  const defaultProps = {
    type: render ? undefined : "button",
    "data-slot": "button",
    "data-size": size,
    "data-variant": variant,
    "data-square": square ? "" : undefined,
    className: "strawberry-button",
  };

  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps(defaultProps, props),
  });
}
