import { mergeClassNames, mergeProps, Select } from "@base-ui/react";

import ChevronsUpDown from "~icons/iconoir/arrow-separate-vertical";
import Check from "~icons/iconoir/check";
import ChevronDown from "~icons/iconoir/nav-arrow-down";
import ChevronUp from "~icons/iconoir/nav-arrow-up";

export namespace SelectRoot {
  export type ValueType<
    Value,
    Multiple extends boolean | undefined = false,
  > = Multiple extends true ? Value[] : Value;
  export interface Props<Value, Multiple extends boolean | undefined = false>
    extends Select.Root.Props<Value, Multiple> {}
}
export const SelectRoot = Select.Root;

export namespace SelectTrigger {
  export interface Variant {
    size: "sm" | "md" | "lg";
  }
  export interface Props extends Select.Trigger.Props, Partial<Variant> {}
}
export function SelectTrigger({ size, children, ...props }: SelectTrigger.Props) {
  return (
    <Select.Trigger
      data-size={size}
      data-slot="select-trigger"
      {...mergeProps({ className: "strawberry-select-trigger" }, props)}
    >
      {children}
      <Select.Icon data-slot="select-icon">
        <ChevronsUpDown className="strasberry-select-icon" />
      </Select.Icon>
    </Select.Trigger>
  );
}

export namespace SelectValue {
  export interface Props extends Select.Value.Props {}
}
export function SelectValue(props: Select.Value.Props) {
  return (
    <Select.Value
      data-slot="select-value"
      {...mergeProps({ className: "strawberry-select-value" }, props)}
    />
  );
}

export namespace SelectPopup {
  export interface Variant {
    sideOffset: Select.Positioner.Props["sideOffset"];
    alignItemWithTrigger: Select.Positioner.Props["alignItemWithTrigger"];
  }
  export interface Props extends Select.Popup.Props, Partial<Variant> {}
}
export function SelectPopup({
  className,
  children,
  sideOffset = 4,
  alignItemWithTrigger = true,
  ...props
}: Select.Popup.Props & {
  sideOffset?: Select.Positioner.Props["sideOffset"];
  alignItemWithTrigger?: Select.Positioner.Props["alignItemWithTrigger"];
}) {
  return (
    <Select.Portal>
      <Select.Positioner
        alignItemWithTrigger={alignItemWithTrigger}
        className="strawberry-select-positioner"
        data-slot="select-positioner"
        sideOffset={sideOffset}
      >
        <Select.Popup
          className="strawberry-select-popup"
          data-slot="select-popup"
          {...props}
        >
          <Select.ScrollUpArrow
            data-slot="select-scroll-up-arrow"
            className="strawberry-select-scroll-arrow"
          >
            <ChevronUp />
          </Select.ScrollUpArrow>

          <span className="strawberry-select-list-container">
            <Select.List
              className={mergeClassNames("strawberry-select-list", className as string)}
              data-slot="select-list"
            >
              {children}
            </Select.List>
          </span>

          <Select.ScrollDownArrow
            data-slot="select-scroll-down-arrow"
            className="strawberry-select-scroll-arrow"
          >
            <ChevronDown />
          </Select.ScrollDownArrow>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

export namespace SelectItem {
  export interface Props extends Select.Item.Props {}
}
export function SelectItem({ children, ...props }: Select.Item.Props) {
  return (
    <Select.Item
      data-slot="select-item"
      {...mergeProps({ className: "strawberry-select-item" }, props)}
    >
      <Select.ItemIndicator data-slot="select-item-indicator">
        <Check />
      </Select.ItemIndicator>
      <Select.ItemText data-slot="select-item-value">{children}</Select.ItemText>
    </Select.Item>
  );
}

export namespace SelectSeparator {
  export interface Props extends Select.Separator.Props {}
}
export function SelectSeparator(props: Select.Separator.Props) {
  return (
    <Select.Separator
      data-slot="select-separator"
      {...mergeProps({ className: "strawberry-select-separator" }, props)}
    />
  );
}

export namespace SelectGroup {
  export interface Props extends Select.Group.Props {}
}
export function SelectGroup(props: SelectGroup.Props) {
  return <Select.Group data-slot="select-group" {...props} />;
}

export namespace SelectGroupLabel {
  export interface Props extends Select.GroupLabel.Props {}
}
export function SelectGroupLabel(props: SelectGroupLabel.Props) {
  return (
    <Select.GroupLabel
      data-slot="select-group-label"
      {...mergeProps({ className: "strawberry-select-group-label" }, props)}
    />
  );
}
