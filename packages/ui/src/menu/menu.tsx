import { Menu, mergeProps } from "@base-ui/react";

import Check from "~icons/iconoir/check";
import ChevronRight from "~icons/iconoir/nav-arrow-right";

export namespace MenuRoot {
  export interface Props extends Menu.Root.Props {}
}
export const MenuRoot = Menu.Root;

export namespace MenuPortal {
  export interface Props extends Menu.Portal.Props {}
}
export const MenuPortal = Menu.Portal;

export namespace MenuTrigger {
  export interface Props extends Menu.Trigger.Props {}
}
export function MenuTrigger(props: MenuTrigger.Props) {
  return <Menu.Trigger data-slot="menu-trigger" {...props} />;
}

export namespace MenuPopup {
  export interface Variant {
    align: Menu.Positioner.Props["align"];
    alignOffset: Menu.Positioner.Props["alignOffset"];
    side: Menu.Positioner.Props["side"];
    sideOffset: Menu.Positioner.Props["sideOffset"];
  }
  export interface Props extends Menu.Popup.Props, Partial<Variant> {}
}
export function MenuPopup({
  children,
  align,
  alignOffset,
  side,
  sideOffset = 4,
  ...props
}: MenuPopup.Props) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        align={align}
        alignOffset={alignOffset}
        className="strawberry-menu-positioner"
        data-slot="menu-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <Menu.Popup
          data-slot="menu-popup"
          {...mergeProps({ className: "strawberry-menu-popup" }, props)}
        >
          <div className="strawberry-menu-popup-container">{children}</div>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
}

export namespace MenuGroup {
  export interface Props extends Menu.Group.Props {}
}
export function MenuGroup(props: MenuGroup.Props) {
  return <Menu.Group data-slot="menu-group" {...props} />;
}

export namespace MenuItem {
  export interface Variant {
    inset: boolean;
    variant: "default" | "destructive";
  }
  export interface Props extends Menu.Item.Props, Partial<Variant> {}
}
export function MenuItem({ inset, variant, ...props }: MenuItem.Props) {
  return (
    <Menu.Item
      data-inset={inset}
      data-variant={variant}
      data-slot="menu-item"
      {...mergeProps({ className: "strawberry-menu-item" }, props)}
    />
  );
}

export namespace MenuCheckboxItem {
  export interface Props extends Menu.CheckboxItem.Props {}
}
export function MenuCheckboxItem({ children, ...props }: MenuCheckboxItem.Props) {
  return (
    <Menu.CheckboxItem
      data-slot="menu-checkbox-item"
      {...mergeProps({ className: "strawberry-menu-special-item" }, props)}
    >
      <Menu.CheckboxItemIndicator data-slot="menu-special-item-icon">
        <Check />
      </Menu.CheckboxItemIndicator>
      <span data-slot="menu-special-item-label">{children}</span>
    </Menu.CheckboxItem>
  );
}

export namespace MenuRadioGroup {
  export interface Props extends Menu.RadioGroup.Props {}
}
export function MenuRadioGroup(props: MenuRadioGroup.Props) {
  return <Menu.RadioGroup data-slot="menu-radio-group" {...props} />;
}

export namespace MenuRadioItem {
  export interface Props extends Menu.RadioItem.Props {}
}
export function MenuRadioItem({ children, value, ...props }: MenuRadioItem.Props) {
  return (
    <Menu.RadioItem
      data-slot="menu-radio-item"
      value={value}
      {...mergeProps({ className: "strawberry-menu-special-item" }, props)}
    >
      <Menu.RadioItemIndicator data-slot="menu-special-item-icon">
        <Check />
      </Menu.RadioItemIndicator>
      <span data-slot="menu-special-item-label">{children}</span>
    </Menu.RadioItem>
  );
}

export namespace MenuGroupLabel {
  export interface Variant {
    inset: boolean;
  }
  export interface Props extends Menu.GroupLabel.Props, Partial<Variant> {}
}
export function MenuGroupLabel({ inset, ...props }: MenuGroupLabel.Props) {
  return (
    <Menu.GroupLabel
      data-inset={inset}
      data-slot="menu-label"
      {...mergeProps({ className: "strawberry-menu-group-label" }, props)}
    />
  );
}

export namespace MenuSeparator {
  export interface Props extends Menu.Separator.Props {}
}
export function MenuSeparator(props: MenuSeparator.Props) {
  return (
    <Menu.Separator
      data-slot="menu-separator"
      {...mergeProps({ className: "strawberry-menu-separator" }, props)}
    />
  );
}

export namespace MenuShortcut {
  export interface Props extends React.ComponentProps<"span"> {}
}
export function MenuShortcut(props: MenuShortcut.Props) {
  return (
    <span
      data-slot="menu-shortcut"
      {...mergeProps({ className: "strawberry-menu-shortcut" }, props)}
    />
  );
}

export namespace MenuSub {
  export interface Props extends Menu.SubmenuRoot.Props {}
}
export function MenuSub(props: MenuSub.Props) {
  return <Menu.SubmenuRoot data-slot="menu-sub" {...props} />;
}

export namespace MenuSubTrigger {
  export interface Variant {
    inset: boolean;
  }
  export interface Props extends Menu.SubmenuTrigger.Props, Partial<Variant> {}
}
export function MenuSubTrigger({ inset, children, ...props }: MenuSubTrigger.Props) {
  return (
    <Menu.SubmenuTrigger
      data-inset={inset}
      data-slot="menu-sub-trigger"
      {...mergeProps({ className: "strawberry-menu-sub-trigger" }, props)}
    >
      {children}
      <ChevronRight data-slot="menu-sub-trigger-icon" />
    </Menu.SubmenuTrigger>
  );
}

export namespace MenuSubPopup {
  export interface Variant {
    align: Menu.Positioner.Props["align"];
    sideOffset: Menu.Positioner.Props["sideOffset"];
    alignOffset: Menu.Positioner.Props["alignOffset"];
  }
  export interface Props extends Menu.Popup.Props, Partial<Variant> {}
}
export function MenuSubPopup({
  sideOffset = 0,
  alignOffset,
  align = "start",
  ...props
}: MenuSubPopup.Props) {
  const defaultAlignOffset = align !== "center" ? -5 : undefined;

  return (
    <MenuPopup
      align={align}
      alignOffset={alignOffset ?? defaultAlignOffset}
      data-slot="menu-sub-content"
      side="inline-end"
      sideOffset={sideOffset}
      {...props}
    />
  );
}
