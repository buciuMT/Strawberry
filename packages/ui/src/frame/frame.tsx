import { mergeProps } from "@base-ui/react";
import type React from "react";

export namespace FrameRoot {
  export interface Variant {
    stackedPanels: boolean;
  }

  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function FrameRoot({ stackedPanels, ...props }: FrameRoot.Props) {
  return (
    <div
      data-slot="frame"
      data-stacked-panels={stackedPanels ? "" : undefined}
      {...mergeProps({ className: "strawberry-frame-root" }, props)}
    />
  );
}

export namespace FramePanel {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FramePanel(props: FramePanel.Props) {
  return (
    <div
      data-slot="frame-panel"
      {...mergeProps({ className: "strawberry-frame-panel" }, props)}
    />
  );
}

export namespace FrameHeader {
  export interface Props extends React.ComponentProps<"header"> {}
}
export function FrameHeader(props: FrameHeader.Props) {
  return (
    <header
      data-slot="frame-panel-header"
      {...mergeProps({ className: "strawberry-frame-header" }, props)}
    />
  );
}

export namespace FrameTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FrameTitle(props: FrameTitle.Props) {
  return (
    <div
      data-slot="frame-panel-title"
      {...mergeProps({ className: "strawberry-frame-title" }, props)}
    />
  );
}

export namespace FrameDescription {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FrameDescription(props: FrameDescription.Props) {
  return (
    <div
      data-slot="frame-panel-description"
      {...mergeProps({ className: "strawberry-frame-description" }, props)}
    />
  );
}

export namespace FrameFooter {
  export interface Props extends React.ComponentProps<"footer"> {}
}
export function FrameFooter(props: FrameFooter.Props) {
  return (
    <footer
      data-slot="frame-panel-footer"
      {...mergeProps({ className: "strawberry-frame-footer" }, props)}
    />
  );
}
