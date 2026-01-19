import { Accordion, mergeProps } from "@base-ui/react";
import ChevronDown from "~icons/iconoir/nav-arrow-down";

export namespace AccordionRoot {
  export interface Props extends Accordion.Root.Props {}
}
export function AccordionRoot(props: AccordionRoot.Props) {
  return <Accordion.Root data-slot="accordion" {...props} />;
}

export namespace AccordionItem {
  export interface Props extends Accordion.Item.Props {}
}
export function AccordionItem(props: AccordionItem.Props) {
  return (
    <Accordion.Item
      data-slot="accordion-item"
      {...mergeProps({ className: "strawberry-accordion-item" }, props)}
    />
  );
}

export namespace AccordionTrigger {
  export interface Props extends Accordion.Trigger.Props {}
}
export function AccordionTrigger({ children, ...props }: AccordionTrigger.Props) {
  return (
    <Accordion.Header className="flex">
      <Accordion.Trigger
        data-slot="accordion-trigger"
        {...mergeProps({ className: "strawberry-accordion-trigger" }, props)}
      >
        {children}
        <ChevronDown />
      </Accordion.Trigger>
    </Accordion.Header>
  );
}

export namespace AccordionPanel {
  export interface Props extends Accordion.Panel.Props {}
}
export function AccordionPanel({ className, children, ...props }: AccordionPanel.Props) {
  return (
    <Accordion.Panel
      data-slot="accordion-panel"
      {...mergeProps({ className: "strawberry-accordion-panel" }, props)}
    >
      <div className={className as string}>{children}</div>
    </Accordion.Panel>
  );
}
