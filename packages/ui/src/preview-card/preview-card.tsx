import { mergeProps, PreviewCard } from "@base-ui/react";

export namespace PreviewCardRoot {
  export interface Props extends PreviewCard.Root.Props {}
}
export const PreviewCardRoot = PreviewCard.Root;

export namespace PreviewCardTrigger {
  export interface Props extends PreviewCard.Trigger.Props {}
}
export function PreviewCardTrigger(props: PreviewCardTrigger.Props) {
  return <PreviewCard.Trigger data-slot="preview-card-trigger" {...props} />;
}

export namespace PreviewCardPopup {
  export interface Variant {
    align: PreviewCard.Positioner.Props["align"];
    sideOffset: PreviewCard.Positioner.Props["sideOffset"];
  }
  export interface Props extends PreviewCard.Popup.Props, Partial<Variant> {}
}
export function PreviewCardPopup({
  children,
  align = "center",
  sideOffset = 4,
  ...props
}: PreviewCardPopup.Props) {
  return (
    <PreviewCard.Portal>
      <PreviewCard.Positioner
        align={align}
        className="strawberry-preview-card-positioner"
        data-slot="preview-card-positioner"
        sideOffset={sideOffset}
      >
        <PreviewCard.Popup
          data-slot="preview-card-content"
          {...mergeProps({ className: "strawberry-preview-card-popup" }, props)}
        >
          {children}
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  );
}
