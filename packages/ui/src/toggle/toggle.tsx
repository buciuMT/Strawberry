import { mergeProps, Toggle, ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react";
import React from "react";

import { Separator } from "..";

const ToggleGroupContext = React.createContext<Partial<ToggleGroup.Variant>>({
  size: undefined,
  variant: undefined,
  orientation: undefined,
});

export namespace ToggleGroup {
  export interface Variant {
    size: "sm" | "md" | "lg";
    variant: "ghost" | "outline";
    orientation: "horizontal" | "vertical";
  }

  export interface Props extends ToggleGroupPrimitive.Props, Partial<Variant> {}
}
export function ToggleGroup({
  children,
  size,
  variant,
  orientation = "horizontal",
  ...props
}: ToggleGroup.Props) {
  return (
    <ToggleGroupPrimitive
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      orientation={orientation}
      {...mergeProps({ className: "strawberry-toggle-group" }, props)}
    >
      <ToggleGroupContext.Provider value={{ size, variant, orientation }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

export namespace ToggleItem {
  export interface Variant {
    size: "sm" | "md" | "lg";
    variant: "ghost" | "outline";
  }

  export interface Props extends Toggle.Props, Partial<Variant> {}
}
export function ToggleItem({ variant, size, ...props }: ToggleItem.Props) {
  const ctx = React.useContext(ToggleGroupContext);

  return (
    <Toggle
      data-size={ctx.size || size}
      data-variant={ctx.variant || variant}
      data-slot="toggle"
      {...mergeProps({ className: "strawberry-toggle-item" }, props)}
    />
  );
}

export namespace ToggleSeparator {
  export interface Props extends Separator.Props {}
}
export function ToggleSeparator({
  orientation = "vertical",
  ...props
}: ToggleSeparator.Props) {
  const ctx = React.useContext(ToggleGroupContext);

  const resolvedOrientation = ctx.orientation || orientation;

  return (
    <Separator
      orientation={resolvedOrientation === "horizontal" ? "vertical" : "horizontal"}
      {...props}
    />
  );
}
