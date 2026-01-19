import { mergeProps, useRender } from "@base-ui/react";

export namespace Label {
  export interface Props extends useRender.ComponentProps<"label"> {}
}
export function Label({ render, ...props }: Label.Props) {
  const defaultProps = {
    className: "strawberry-label",
    "data-slot": "label",
  };

  return useRender({
    defaultTagName: "label",
    props: mergeProps<"label">(defaultProps, props),
    render,
  });
}
