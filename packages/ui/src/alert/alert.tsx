import { mergeProps } from "@base-ui/react";
import type React from "react";

export namespace AlertRoot {
  export interface Variant {
    variant: "normal" | "info" | "success" | "warning" | "error";
  }
  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function AlertRoot({ variant, ...props }: AlertRoot.Props) {
  return (
    <div
      data-slot="alert"
      role="alert"
      data-variant={variant}
      {...mergeProps({ className: "strawberry-alert-root" }, props)}
    />
  );
}

export namespace AlertTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertTitle(props: AlertTitle.Props) {
  return (
    <div
      data-slot="alert-title"
      {...mergeProps({ className: "strawberry-alert-title" }, props)}
    />
  );
}

export namespace AlertDescription {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertDescription(props: AlertDescription.Props) {
  return (
    <div
      data-slot="alert-description"
      {...mergeProps({ className: "strawberry-alert-description" }, props)}
    />
  );
}

export namespace AlertAction {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertAction(props: AlertAction.Props) {
  return (
    <div
      data-slot="alert-action"
      {...mergeProps({ className: "strawberry-alert-action" }, props)}
    />
  );
}
