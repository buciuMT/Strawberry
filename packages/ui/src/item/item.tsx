import { mergeProps, useRender } from "@base-ui/react";
import type React from "react";

import { Separator } from "..";

export namespace ItemGroup {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function ItemGroup(props: ItemGroup.Props) {
  return (
    <div
      data-slot="item-group"
      {...mergeProps(
        { role: "list", className: "group/item-group strawberry-item-group" },
        props,
      )}
    />
  );
}

export namespace ItemSeparator {
  export interface Props extends Separator.Props {}
}
export function ItemSeparator(props: ItemSeparator.Props) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      {...mergeProps({ className: "strawberry-item-separator" }, props)}
    />
  );
}

export namespace ItemRoot {
  export interface Variant {
    variant: "default" | "outline" | "card";
    size: "sm" | "md";
  }

  export interface Props extends useRender.ComponentProps<"div">, Partial<Variant> {}
}
export function ItemRoot({ variant, size, render, ...props }: ItemRoot.Props) {
  const defaultProps = {
    "data-slot": "item",
    "data-variant": variant,
    "data-size": size,
    className: "group/item strawberry-item-root",
  };

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps(defaultProps, props),
  });
}

export namespace ItemMedia {
  export interface Variant {
    variant: "default" | "icon" | "image";
  }

  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function ItemMedia({ variant, ...props }: ItemMedia.Props) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      {...mergeProps({ className: "strawberry-item-media" }, props)}
    />
  );
}

export namespace ItemContent {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function ItemContent(props: ItemContent.Props) {
  return (
    <div
      data-slot="item-content"
      {...mergeProps({ className: "strawberry-item-content" }, props)}
    />
  );
}

export namespace ItemTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function ItemTitle(props: ItemTitle.Props) {
  return (
    <div
      data-slot="item-title"
      {...mergeProps({ className: "strawberry-item-title" }, props)}
    />
  );
}

export namespace ItemDescription {
  export interface Props extends React.ComponentProps<"p"> {}
}
export function ItemDescription(props: ItemDescription.Props) {
  return (
    <p
      data-slot="item-description"
      {...mergeProps({ className: "strawberry-item-description" }, props)}
    />
  );
}

export namespace ItemActions {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function ItemActions(props: ItemActions.Props) {
  return (
    <div
      data-slot="item-actions"
      {...mergeProps({ className: "strawberry-item-actions" }, props)}
    />
  );
}

export namespace ItemHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function ItemHeader(props: ItemHeader.Props) {
  return (
    <div
      data-slot="item-header"
      {...mergeProps({ className: "strawberry-item-header" }, props)}
    />
  );
}

export namespace ItemFooter {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function ItemFooter(props: ItemFooter.Props) {
  return (
    <div
      data-slot="item-footer"
      {...mergeProps({ className: "strawberry-item-footer" }, props)}
    />
  );
}
