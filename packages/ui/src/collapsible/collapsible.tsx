import { Collapsible, mergeProps } from "@base-ui/react";

export namespace CollapsibleRoot {
  export interface Props extends Collapsible.Root.Props {}
}
export function CollapsibleRoot(props: CollapsibleRoot.Props) {
  return <Collapsible.Root data-slot="collapsible" {...props} />;
}

export namespace CollapsibleTrigger {
  export interface Props extends Collapsible.Trigger.Props {}
}
export function CollapsibleTrigger(props: CollapsibleTrigger.Props) {
  return (
    <Collapsible.Trigger
      data-slot="collapsible-trigger"
      {...mergeProps({ className: "strawberry-collapsible-trigger" }, props)}
    />
  );
}

export namespace CollapsiblePanel {
  export interface Props extends Collapsible.Panel.Props {}
}
export function CollapsiblePanel(props: CollapsiblePanel.Props) {
  return (
    <Collapsible.Panel
      data-slot="collapsible-panel"
      {...mergeProps({ className: "strawberry-collapsible-panel" }, props)}
    />
  );
}
