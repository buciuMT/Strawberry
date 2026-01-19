import { mergeProps } from "@base-ui/react";
import { Tabs } from "@base-ui/react/tabs";

export namespace TabsRoot {
  export interface Props extends Tabs.Root.Props {}
}
export function TabsRoot(props: TabsRoot.Props) {
  return (
    <Tabs.Root
      data-slot="tabs"
      {...mergeProps({ className: "strawberry-tabs-root" }, props)}
    />
  );
}

export namespace TabsList {
  export interface Variant {
    variant: "default" | "underline";
  }
  export interface Props extends Tabs.List.Props, Partial<Variant> {}
}
export function TabsList({ variant, children, ...props }: TabsList.Props) {
  return (
    <Tabs.List
      data-variant={variant}
      data-slot="tabs-list"
      {...mergeProps({ className: "strawberry-tabs-list" }, props)}
    >
      {children}
      <Tabs.Indicator
        className="strawberry-tabs-indicator"
        data-variant={variant}
        data-slot="tab-indicator"
      />
    </Tabs.List>
  );
}

export namespace TabsTab {
  export interface Props extends Tabs.Tab.Props {}
}
export function TabsTab({ value, ...props }: TabsTab.Props) {
  return (
    <Tabs.Tab
      value={value}
      data-slot="tabs-trigger"
      {...mergeProps({ className: "strawberry-tabs-tab" }, props)}
    />
  );
}

export namespace TabsPanel {
  export interface Props extends Tabs.Panel.Props {}
}
export function TabsPanel({ value, ...props }: TabsPanel.Props) {
  return (
    <Tabs.Panel
      value={value}
      data-slot="tabs-content"
      {...mergeProps({ className: "strawberry-tabs-panel" }, props)}
    />
  );
}
