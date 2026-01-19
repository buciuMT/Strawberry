import { mergeProps } from "@base-ui/react";

import { Heading, Text } from "..";

export namespace EmptyRoot {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyRoot(props: EmptyRoot.Props) {
  return (
    <div
      data-slot="empty"
      {...mergeProps({ className: "strawberry-empty-root" }, props)}
    />
  );
}

export namespace EmptyHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyHeader(props: EmptyHeader.Props) {
  return (
    <div
      data-slot="empty-header"
      {...mergeProps({ className: "strawberry-empty-header" }, props)}
    />
  );
}

export namespace EmptyMedia {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyMedia(props: EmptyMedia.Props) {
  return (
    <div
      data-slot="empty-media"
      {...mergeProps({ className: "strawberry-empty-media" }, props)}
    />
  );
}

export namespace EmptyTitle {
  export type Props = Heading.Props;
}
export function EmptyTitle(props: EmptyTitle.Props) {
  return (
    <Heading
      data-slot="empty-title"
      {...mergeProps(
        {
          render: <div />,
          size: "xl",
          leading: "sm",
          variant: "contrast",
          weight: "plus",
        },
        props,
      )}
    />
  );
}

export namespace EmptyDescription {
  export type Props = Text.Props;
}
export function EmptyDescription(props: EmptyDescription.Props) {
  return (
    <Text
      data-slot="empty-description"
      {...mergeProps(
        {
          as: "div",
          size: "sm",
          leading: "md",
          className: "strawberry-empty-description",
        },
        props,
      )}
    />
  );
}

export namespace EmptyContent {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyContent(props: EmptyContent.Props) {
  return (
    <div
      data-slot="empty-content"
      {...mergeProps({ className: "strawberry-empty-content" }, props)}
    />
  );
}
