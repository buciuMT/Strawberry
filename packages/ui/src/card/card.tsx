import { mergeProps } from "@base-ui/react";
import type React from "react";
import { Heading } from "../heading";
import { Text } from "../text";

export namespace CardRoot {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardRoot(props: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-root"
      {...mergeProps({ className: "strawberry-card-root" }, props)}
    />
  );
}

export namespace CardHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardHeader(props: CardHeader.Props) {
  return (
    <div
      data-slot="card-header"
      {...mergeProps({ className: "strawberry-card-header" }, props)}
    />
  );
}

export namespace CardTitle {
  export type Props = Heading.Props;
}
export function CardTitle(props: CardTitle.Props) {
  return (
    <Heading
      data-slot="card-title"
      {...mergeProps(
        {
          as: "h3",
          size: "lg",
          weight: "plus",
          variant: "contrast",
        },
        props,
      )}
    />
  );
}

export namespace CardDescription {
  export type Props = Text.Props;
}
export function CardDescription(props: CardDescription.Props) {
  return <Text data-slot="card-description" {...mergeProps({ size: "sm" }, props)} />;
}

export namespace CardAction {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardAction(props: CardAction.Props) {
  return (
    <div
      data-slot="card-action"
      {...mergeProps({ className: "strawberry-card-action" }, props)}
    />
  );
}

export namespace CardPanel {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardPanel(props: CardPanel.Props) {
  return (
    <div
      data-slot="card-panel"
      {...mergeProps({ className: "strawberry-card-panel" }, props)}
    />
  );
}

export namespace CardFooter {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardFooter(props: CardFooter.Props) {
  return (
    <div
      data-slot="card-footer"
      {...mergeProps({ className: "strawberry-card-footer" }, props)}
    />
  );
}
