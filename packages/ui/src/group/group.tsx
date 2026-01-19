import { mergeProps, useRender } from "@base-ui/react";
import type React from "react";

import { Separator } from "..";

export namespace GroupRoot {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function GroupRoot(props: GroupRoot.Props) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: lgtm
    <div
      data-slot="group"
      role="group"
      {...mergeProps({ className: "strawberry-group-root" }, props)}
    />
  );
}

export namespace GroupText {
  export interface Props extends useRender.ComponentProps<"div"> {}
}
export function GroupText({ render, ...props }: GroupText.Props) {
  const defaultProps = {
    className: "strawberry-group-text",
    "data-slot": "group-text",
  };
  return useRender({
    defaultTagName: "div",
    props: mergeProps(defaultProps, props),
    render,
  });
}

export namespace GroupSeparator {
  export interface Props extends Separator.Props {}
}
export function GroupSeparator(props: GroupSeparator.Props) {
  return (
    <Separator
      {...mergeProps(
        { orientation: "vertical", className: "strawberry-group-separator" },
        props,
      )}
    />
  );
}
