import { Autocomplete, mergeClassNames, mergeProps } from "@base-ui/react";

import ChevronsUpDown from "~icons/iconoir/arrow-separate-vertical";
import Xmark from "~icons/iconoir/xmark";

import { Input, ScrollArea } from "..";

export namespace AutocompleteRoot {
  export interface Props<T> extends Autocomplete.Root.Props<T> {}
}
export const AutocompleteRoot = Autocomplete.Root;

export namespace AutocompleteInput {
  export interface Variant {
    showTrigger: boolean;
    showClear: boolean;
    size: "sm" | "md" | "lg";
  }
  export interface Props
    extends Omit<Autocomplete.Input.Props, "size">,
      Partial<Variant> {}
}
export function AutocompleteInput({
  showTrigger = false,
  showClear = false,
  size,
  ...props
}: AutocompleteInput.Props) {
  return (
    <div className="strawberry-autocomplete-input" data-size={size}>
      <Autocomplete.Input
        data-slot="autocomplete-input"
        render={<Input size={size} />}
        {...props}
      />

      {showTrigger && (
        <Autocomplete.Trigger
          data-slot="autocomplete-trigger"
          className="strawberry-autocomplete-button"
        >
          <ChevronsUpDown />
        </Autocomplete.Trigger>
      )}

      {showClear && (
        <Autocomplete.Clear
          data-slot="autocomplete-clear"
          className="strawberry-autocomplete-button"
        >
          <Xmark />
        </Autocomplete.Clear>
      )}
    </div>
  );
}

export namespace AutocompletePopup {
  export interface Variant {
    sideOffset: number;
  }
  export interface Props extends Autocomplete.Popup.Props, Partial<Variant> {}
}
export function AutocompletePopup({
  className,
  children,
  sideOffset = 4,
  ...props
}: AutocompletePopup.Props) {
  return (
    <Autocomplete.Portal>
      <Autocomplete.Positioner
        className="strawberry-autcomplete-positioner"
        data-slot="autocomplete-positioner"
        sideOffset={sideOffset}
      >
        <span
          className={mergeClassNames(
            "strawberry-autocomplete-panel",
            className as string,
          )}
        >
          <Autocomplete.Popup
            className="strawberry-autocomplete-popup"
            data-slot="autocomplete-popup"
            {...props}
          >
            {children}
          </Autocomplete.Popup>
        </span>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  );
}

export namespace AutocompleteItem {
  export interface Props extends Autocomplete.Item.Props {}
}
export function AutocompleteItem(props: AutocompleteItem.Props) {
  return (
    <Autocomplete.Item
      data-slot="autocomplete-item"
      {...mergeProps({ className: "strawberry-autocomplete-item" }, props)}
    />
  );
}

export namespace AutocompleteSeparator {
  export interface Props extends Autocomplete.Separator.Props {}
}
export function AutocompleteSeparator(props: AutocompleteSeparator.Props) {
  return (
    <Autocomplete.Separator
      data-slot="autocomplete-separator"
      {...mergeProps({ className: "strawberry-autocomplete-separator" }, props)}
    />
  );
}

export namespace AutocompleteGroup {
  export interface Props extends Autocomplete.Group.Props {}
}
export function AutocompleteGroup(props: AutocompleteGroup.Props) {
  return <Autocomplete.Group data-slot="autocomplete-group" {...props} />;
}

export namespace AutocompleteGroupLabel {
  export interface Props extends Autocomplete.GroupLabel.Props {}
}
export function AutocompleteGroupLabel(props: AutocompleteGroupLabel.Props) {
  return (
    <Autocomplete.GroupLabel
      data-slot="autocomplete-group-label"
      {...mergeProps({ className: "strawberry-autocomplete-group-label" }, props)}
    />
  );
}

export namespace AutocompleteEmpty {
  export interface Props extends Autocomplete.Empty.Props {}
}
export function AutocompleteEmpty(props: AutocompleteEmpty.Props) {
  return (
    <Autocomplete.Empty
      data-slot="autocomplete-empty"
      {...mergeProps({ className: "strawberry-autocomplete-empty" }, props)}
    />
  );
}

export namespace AutocompleteRow {
  export interface Props extends Autocomplete.Row.Props {}
}
export function AutocompleteRow(props: Autocomplete.Row.Props) {
  return <Autocomplete.Row data-slot="autocomplete-row" {...props} />;
}

export namespace AutocompleteValue {
  export interface Props extends Autocomplete.Value.Props {}
}
export function AutocompleteValue(props: AutocompleteValue.Props) {
  return <Autocomplete.Value data-slot="autocomplete-value" {...props} />;
}

export namespace AutocompleteList {
  export interface Props extends Autocomplete.List.Props {}
}
export function AutocompleteList(props: AutocompleteList.Props) {
  return (
    <ScrollArea.Root scrollbarGutter scrollFade>
      <Autocomplete.List
        data-slot="autocomplete-list"
        {...mergeProps({ className: "strawberry-autocomplete-list" }, props)}
      />
    </ScrollArea.Root>
  );
}

export namespace AutocompleteClear {
  export interface Props extends Autocomplete.Clear.Props {}
}
export function AutocompleteClear(props: AutocompleteClear.Props) {
  return (
    <Autocomplete.Clear
      data-slot="autocomplete-clear"
      {...mergeProps({ className: "strawberry-autocomplete-clear" }, props)}
    >
      <Xmark />
    </Autocomplete.Clear>
  );
}

export namespace AutocompleteStatus {
  export interface Props extends Autocomplete.Status.Props {}
}
export function AutocompleteStatus(props: AutocompleteStatus.Props) {
  return (
    <Autocomplete.Status
      data-slot="autocomplete-status"
      {...mergeProps({ className: "strawberry-autocomplete-status" }, props)}
    />
  );
}

export namespace AutocompleteCollection {
  export interface Props extends Autocomplete.Collection.Props {}
}
export function AutocompleteCollection(props: AutocompleteCollection.Props) {
  return <Autocomplete.Collection data-slot="autocomplete-collection" {...props} />;
}

export namespace AutocompleteTrigger {
  export interface Props extends Autocomplete.Trigger.Props {}
}
export function AutocompleteTrigger(props: AutocompleteTrigger.Props) {
  return <Autocomplete.Trigger data-slot="autocomplete-trigger" {...props} />;
}
