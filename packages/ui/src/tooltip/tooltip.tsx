import { mergeProps } from "@base-ui/react";
import { Tooltip } from "@base-ui/react/tooltip";

export const createHandle = Tooltip.createHandle;

export namespace TooltipProvider {
  export interface Props extends Tooltip.Provider.Props {}
}
export const TooltipProvider = Tooltip.Provider;

export namespace TooltipRoot {
  export interface Props extends Tooltip.Root.Props {}
}
export const TooltipRoot = Tooltip.Root;

export namespace TooltipTrigger {
  export interface Props extends Tooltip.Trigger.Props {}
}
export function TooltipTrigger(props: TooltipTrigger.Props) {
  return <Tooltip.Trigger data-slot="tooltip-trigger" {...props} />;
}

export namespace TooltipPopup {
  export interface Variant {
    align: Tooltip.Positioner.Props["align"];
    side: Tooltip.Positioner.Props["side"];
    sideOffset: Tooltip.Positioner.Props["sideOffset"];
  }
  export interface Props extends Tooltip.Popup.Props, Partial<Variant> {}
}
export function TooltipPopup({
  align = "center",
  sideOffset = 4,
  side = "top",
  children,
  ...props
}: TooltipPopup.Props) {
  return (
    <Tooltip.Portal>
      <Tooltip.Positioner
        align={align}
        className="strawberry-tooltip-positioner"
        data-slot="tooltip-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <Tooltip.Popup
          data-slot="tooltip-popup"
          {...mergeProps({ className: "strawberry-tooltip-popup" }, props)}
        >
          <Tooltip.Viewport
            className="strawberry-tooltip-viewport"
            data-slot="tooltip-viewport"
          >
            {children}
          </Tooltip.Viewport>
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  );
}
