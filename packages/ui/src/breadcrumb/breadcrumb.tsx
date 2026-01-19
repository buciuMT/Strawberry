import { mergeProps, useRender } from "@base-ui/react";

import Ellipsis from "~icons/iconoir/more-horiz";
import ChevronRight from "~icons/iconoir/nav-arrow-right";

export namespace BreadcrumbRoot {
  export interface Props extends React.ComponentProps<"nav"> {}
}
export function BreadcrumbRoot({ ...props }: BreadcrumbRoot.Props) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

export namespace BreadcrumbList {
  export interface Props extends React.ComponentProps<"ol"> {}
}
export function BreadcrumbList(props: BreadcrumbList.Props) {
  return (
    <ol
      data-slot="breadcrumb-list"
      {...mergeProps({ className: "strawberry-breadcrumb-list" }, props)}
    />
  );
}

export namespace BreadcrumbItem {
  export interface Props extends React.ComponentProps<"li"> {}
}
export function BreadcrumbItem(props: BreadcrumbItem.Props) {
  return (
    <li
      data-slot="breadcrumb-item"
      {...mergeProps({ className: "strawberry-breadcrumb-item" }, props)}
    />
  );
}

export namespace BreadcrumbLink {
  export interface Props extends useRender.ComponentProps<"a"> {}
}
export function BreadcrumbLink({ render, ...props }: BreadcrumbLink.Props) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps(
      {
        "data-slot": "breadcrumb-link",
        className: "strawberry-breadcrumb-link",
      },
      props,
    ),
  });
}

export namespace BreadcrumbPage {
  export interface Props extends React.ComponentProps<"span"> {}
}
export function BreadcrumbPage(props: BreadcrumbPage.Props) {
  return (
    // biome-ignore lint(a11y/useFocusableInteractive): known
    <span
      aria-current="page"
      aria-disabled="true"
      role="link"
      data-slot="breadcrumb-page"
      {...mergeProps({ className: "strawberry-breadcrumb-page" }, props)}
    />
  );
}

export namespace BreadcrumbSeparator {
  export interface Props extends React.ComponentProps<"li"> {}
}
export function BreadcrumbSeparator(props: BreadcrumbSeparator.Props) {
  return (
    <li
      aria-hidden="true"
      data-slot="breadcrumb-separator"
      role="presentation"
      {...mergeProps(
        { className: "strawberry-breadcrumb-separator", children: <ChevronRight /> },
        props,
      )}
    />
  );
}

export namespace BreadcrumbEllipsis {
  export interface Props extends React.ComponentProps<"span"> {}
}
export function BreadcrumbEllipsis(props: BreadcrumbEllipsis.Props) {
  return (
    <span
      aria-hidden="true"
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      {...props}
    >
      <Ellipsis />
      <span className="sr-only">More</span>
    </span>
  );
}
