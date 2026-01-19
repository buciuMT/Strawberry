import { mergeProps, useRender } from "@base-ui/react";

export namespace Text {
  export interface Variant {
    size: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
    leading: "sm" | "md" | "lg" | "xl";
    weight: "normal" | "plus";
    font: "sans" | "mono";
    variant: "normal" | "contrast" | "accent" | "accent-contrast";
  }

  type TagProps =
    | ({ as?: "span" } & useRender.ComponentProps<"span">)
    | ({ as: "div" } & useRender.ComponentProps<"div">)
    | ({ as: "p" } & useRender.ComponentProps<"p">)
    | ({ as: "label" } & useRender.ComponentProps<"label">);

  export type Props = TagProps & Partial<Variant>;
}

export function Text({
  as = "span",
  size,
  leading,
  weight,
  font,
  variant,
  render,
  ...props
}: Text.Props) {
  const defaultProps = {
    type: render ? undefined : as,
    "data-size": size,
    "data-leading": leading,
    "data-weight": weight,
    "data-font": font,
    "data-variant": variant,
    className: "strawberry-text",
  };

  return useRender({
    defaultTagName: as,
    render,
    props: mergeProps(defaultProps, props),
  });
}
