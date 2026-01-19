import { mergeProps, useRender } from "@base-ui/react";

export namespace Badge {
  export interface Variants {
    variant: "default" | "info" | "success" | "warning" | "danger" | "outline";
    rounded: boolean;
  }
  export interface Props extends useRender.ComponentProps<"span">, Partial<Variants> {}
}

export function Badge({ render, variant, rounded, ...props }: Badge.Props) {
  const typeValue = render ? undefined : "span";
  const defaultProps = {
    "data-slot": "chip",
    "data-variant": variant,
    "data-rounded": rounded ? "" : undefined,
    type: typeValue,
    className: "strawberry-badge",
  };

  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps(defaultProps, props),
  });
}
