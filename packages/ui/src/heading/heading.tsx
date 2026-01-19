import { mergeProps, useRender } from "@base-ui/react";

export namespace Heading {
  export interface Variant {
    size: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
    leading: "sm" | "md" | "lg" | "xl";
    weight: "normal" | "plus";
    font: "sans" | "mono";
    variant: "normal" | "contrast" | "accent" | "accent-contrast";
  }

  type TagProps =
    | ({ as?: "h1" } & useRender.ComponentProps<"h1">)
    | ({ as: "h2" } & useRender.ComponentProps<"h2">)
    | ({ as: "h3" } & useRender.ComponentProps<"h3">)
    | ({ as: "h4" } & useRender.ComponentProps<"h4">)
    | ({ as: "h5" } & useRender.ComponentProps<"h5">)
    | ({ as: "h6" } & useRender.ComponentProps<"h6">);

  export type Props = TagProps & Partial<Variant>;
}

export function Heading({
  as = "h1",
  size,
  leading,
  weight,
  font,
  variant,
  render,
  ...props
}: Heading.Props) {
  const defaultProps = {
    type: render ? undefined : as,
    "data-size": size,
    "data-leading": leading,
    "data-weight": weight,
    "data-font": font,
    "data-variant": variant,
    className: "strawberry-heading",
  };

  return useRender({
    defaultTagName: as,
    render,
    props: mergeProps(defaultProps, props),
  });
}
