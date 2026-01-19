import { Combobox, mergeClassNames, mergeProps } from "@base-ui/react";
import React from "react";

import ChevronsUpDown from "~icons/iconoir/arrow-separate-vertical";
import Check from "~icons/iconoir/check";
import Xmark from "~icons/iconoir/xmark";

import { Input, ScrollArea } from "..";

const ComboboxContext = React.createContext<{
  chipsRef: React.RefObject<HTMLDivElement | null> | null;
  multiple: boolean;
}>({
  chipsRef: null,
  multiple: false,
});

export namespace ComboboxRoot {
  export type ValueType<
    Value,
    Multiple extends boolean | undefined,
  > = Multiple extends true ? Value[] : Value;
  export interface Props<Value, Multiple extends boolean | undefined>
    extends Combobox.Root.Props<Value, Multiple> {}
}
export function ComboboxRoot<Value, Multiple extends boolean | undefined = false>(
  props: ComboboxRoot.Props<Value, Multiple>,
) {
  const chipsRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <ComboboxContext.Provider value={{ chipsRef, multiple: !!props.multiple }}>
      <Combobox.Root {...props} />
    </ComboboxContext.Provider>
  );
}

export namespace ComboboxInput {
  export interface Variant {
    showTrigger: boolean;
    showClear: boolean;
    size: "sm" | "md" | "lg";
  }
  export interface Props extends Omit<Combobox.Input.Props, "size">, Partial<Variant> {}
}
export function ComboboxInput({
  showTrigger = true,
  showClear = false,
  size,
  ...props
}: ComboboxInput.Props) {
  const ctx = React.useContext(ComboboxContext);

  if (ctx.multiple) {
    return (
      <Combobox.Input
        data-size={size}
        data-slot="combobox-input"
        {...mergeProps({ className: "strawberry-combobox-input-multiple" }, props)}
      />
    );
  }

  return (
    <div className="strawberry-combobox-input" data-size={size}>
      <Combobox.Input
        data-slot="combobox-input"
        render={<Input size={size} />}
        {...props}
      />
      {showTrigger && (
        <ComboboxTrigger className="strawberry-combobox-button">
          <ChevronsUpDown />
        </ComboboxTrigger>
      )}

      {showClear && (
        <ComboboxClear className="strawberry-combobox-button">
          <Xmark />
        </ComboboxClear>
      )}
    </div>
  );
}

export namespace ComboboxTrigger {
  export interface Props extends Combobox.Trigger.Props {}
}
export function ComboboxTrigger(props: ComboboxTrigger.Props) {
  return <Combobox.Trigger data-slot="combobox-trigger" {...props} />;
}

export namespace ComboboxClear {
  export interface Props extends Combobox.Clear.Props {}
}
export function ComboboxClear(props: ComboboxClear.Props) {
  return <Combobox.Clear data-slot="combobox-clear" {...props} />;
}

export namespace ComboboxPopup {
  export interface Variant {
    sideOffset: number;
  }
  export interface Props extends Combobox.Popup.Props, Partial<Variant> {}
}
export function ComboboxPopup({
  className,
  children,
  sideOffset = 4,
  ...props
}: ComboboxPopup.Props) {
  const ctx = React.useContext(ComboboxContext);

  return (
    <Combobox.Portal>
      <Combobox.Positioner
        anchor={ctx.chipsRef}
        className="strawberry-combobox-positioner"
        data-slot="combobox-positioner"
        sideOffset={sideOffset}
      >
        <span
          className={mergeClassNames("strawberry-combobox-panel", className as string)}
        >
          <Combobox.Popup
            className="strawberry-combobox-popup"
            data-slot="combobox-popup"
            {...props}
          >
            {children}
          </Combobox.Popup>
        </span>
      </Combobox.Positioner>
    </Combobox.Portal>
  );
}

export namespace ComboboxItem {
  export interface Props extends Combobox.Item.Props {}
}
export function ComboboxItem({ children, ...props }: ComboboxItem.Props) {
  return (
    <Combobox.Item
      data-slot="combobox-item"
      {...mergeProps({ className: "strawberry-combobox-item" }, props)}
    >
      <Combobox.ItemIndicator data-slot="combobox-item-indicator">
        <Check />
      </Combobox.ItemIndicator>
      <div data-slot="combobox-item-label">{children}</div>
    </Combobox.Item>
  );
}

export namespace ComboboxSeparator {
  export interface Props extends Combobox.Separator.Props {}
}
export function ComboboxSeparator(props: ComboboxSeparator.Props) {
  return (
    <Combobox.Separator
      data-slot="combobox-separator"
      {...mergeProps({ className: "strawberry-combobox-separator" }, props)}
    />
  );
}

export namespace ComboboxGroup {
  export interface Props extends Combobox.Group.Props {}
}
export function ComboboxGroup(props: ComboboxGroup.Props) {
  return <Combobox.Group data-slot="combobox-group" {...props} />;
}

export namespace ComboboxGroupLabel {
  export interface Props extends Combobox.GroupLabel.Props {}
}
export function ComboboxGroupLabel(props: ComboboxGroupLabel.Props) {
  return (
    <Combobox.GroupLabel
      data-slot="combobox-group-label"
      {...mergeProps({ className: "strawberry-combobox-group-label" }, props)}
    />
  );
}

export namespace ComboboxEmpty {
  export interface Props extends Combobox.Empty.Props {}
}
export function ComboboxEmpty(props: ComboboxEmpty.Props) {
  return (
    <Combobox.Empty
      data-slot="combobox-empty"
      {...mergeProps({ className: "strawberry-combobox-empty" }, props)}
    />
  );
}

export namespace ComboboxRow {
  export interface Props extends Combobox.Row.Props {}
}
export function ComboboxRow(props: ComboboxRow.Props) {
  return <Combobox.Row data-slot="combobox-row" {...props} />;
}

export namespace ComboboxValue {
  export interface Props extends Combobox.Value.Props {}
}
export function ComboboxValue(props: ComboboxValue.Props) {
  return <Combobox.Value data-slot="combobox-value" {...props} />;
}

export namespace ComboboxList {
  export interface Props extends Combobox.List.Props {}
}
export function ComboboxList(props: ComboboxList.Props) {
  return (
    <ScrollArea.Root scrollbarGutter scrollFade>
      <Combobox.List
        data-slot="combobox-list"
        {...mergeProps({ className: "strawberry-combobox-list" }, props)}
      />
    </ScrollArea.Root>
  );
}

export namespace ComboboxStatus {
  export interface Props extends Combobox.Status.Props {}
}
export function ComboboxStatus(props: ComboboxStatus.Props) {
  return (
    <Combobox.Status
      data-slot="combobox-status"
      {...mergeProps({ className: "strawberry-combobox-status" }, props)}
    />
  );
}

export namespace ComboboxCollection {
  export interface Props extends Combobox.Collection.Props {}
}
export function ComboboxCollection(props: ComboboxCollection.Props) {
  return <Combobox.Collection data-slot="combobox-collection" {...props} />;
}

export namespace ComboboxChips {
  export interface Props extends Combobox.Chips.Props {}
}
export function ComboboxChips(props: ComboboxChips.Props) {
  const ctx = React.useContext(ComboboxContext);

  return (
    <Combobox.Chips
      data-slot="combobox-chips"
      ref={ctx.chipsRef}
      {...mergeProps({ className: "strawberry-combobox-chips" }, props)}
    />
  );
}

export namespace ComboboxChip {
  export interface Props extends Combobox.Chip.Props {}
}
export function ComboboxChip({ children, ...props }: ComboboxChip.Props) {
  return (
    <Combobox.Chip
      data-slot="combobox-chip"
      {...mergeProps({ className: "strawberry-combobox-chip" }, props)}
    >
      {children}
      <ComboboxChipRemove />
    </Combobox.Chip>
  );
}

export namespace ComboboxChipRemove {
  export interface Props extends Combobox.ChipRemove.Props {}
}
export function ComboboxChipRemove({ children, ...props }: ComboboxChipRemove.Props) {
  return (
    <Combobox.ChipRemove
      aria-label="Remove"
      data-slot="combobox-chip-remove"
      {...mergeProps({ className: "strawberry-combobox-chip-remove" }, props)}
    >
      <Xmark />
    </Combobox.ChipRemove>
  );
}
