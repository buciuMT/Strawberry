import { mergeProps, Popover } from "@base-ui/react";

export const createHandle = Popover.createHandle;

export namespace PopoverRoot {
  export interface Props extends Popover.Root.Props {}
}
export const PopoverRoot = Popover.Root;

export namespace PopoverTrigger {
  export interface Props extends Popover.Trigger.Props {}
}
export function PopoverTrigger(props: PopoverTrigger.Props) {
  return <Popover.Trigger data-slot="popover-trigger" {...props} />;
}

export namespace PopoverPopup {
  export interface Variant {
    side: Popover.Positioner.Props["side"];
    align: Popover.Positioner.Props["align"];
    sideOffset: Popover.Positioner.Props["sideOffset"];
    alignOffset: Popover.Positioner.Props["alignOffset"];
    tooltipStyle: boolean;
  }
  export interface Props extends Popover.Popup.Props, Partial<Variant> {}
}
export function PopoverPopup({
  children,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  alignOffset = 0,
  tooltipStyle = false,
  ...props
}: PopoverPopup.Props) {
  return (
    <Popover.Portal>
      <Popover.Positioner
        align={align}
        alignOffset={alignOffset}
        className="strawberry-popover-positioner"
        data-slot="popover-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <Popover.Popup
          data-tooltip-style={!tooltipStyle ? undefined : ""}
          data-slot="popover-popup"
          {...mergeProps({ className: "strawberry-popover-popup" }, props)}
        >
          <Popover.Viewport
            className="strawberry-popover-viewport"
            data-tooltip-style={!tooltipStyle ? undefined : ""}
            data-slot="popover-viewport"
          >
            {children}
          </Popover.Viewport>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  );
}

export namespace PopoverClose {
  export interface Props extends Popover.Close.Props {}
}
export function PopoverClose(props: PopoverClose.Props) {
  return <Popover.Close data-slot="popover-close" {...props} />;
}

export namespace PopoverTitle {
  export interface Props extends Popover.Title.Props {}
}
export function PopoverTitle(props: PopoverTitle.Props) {
  return (
    <Popover.Title
      data-slot="popover-title"
      {...mergeProps({ className: "strawberry-popover-title" }, props)}
    />
  );
}

export namespace PopoverDescription {
  export interface Props extends Popover.Description.Props {}
}
export function PopoverDescription(props: PopoverDescription.Props) {
  return (
    <Popover.Description
      data-slot="popover-description"
      {...mergeProps({ className: "strawberry-popover-description" }, props)}
    />
  );
}
