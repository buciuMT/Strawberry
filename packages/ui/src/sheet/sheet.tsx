import { mergeProps } from "@base-ui/react";
import { Dialog as Sheet } from "@base-ui/react/dialog";

import Xmark from "~icons/iconoir/xmark";

import { Button, ScrollArea } from "..";

export namespace SheetRoot {
  export interface Props extends Sheet.Root.Props {}
}
export const SheetRoot = Sheet.Root;

export namespace SheetPortal {
  export interface Props extends Sheet.Portal.Props {}
}
export const SheetPortal = Sheet.Portal;

export namespace SheetTrigger {
  export interface Props extends Sheet.Trigger.Props {}
}
export function SheetTrigger(props: SheetTrigger.Props) {
  return <Sheet.Trigger data-slot="sheet-trigger" {...props} />;
}

export namespace SheetClose {
  export interface Props extends Sheet.Close.Props {}
}
export function SheetClose(props: SheetClose.Props) {
  return <Sheet.Close data-slot="sheet-close" {...props} />;
}

export namespace SheetBackdrop {
  export interface Props extends Sheet.Backdrop.Props {}
}
export function SheetBackdrop(props: SheetBackdrop.Props) {
  return (
    <Sheet.Backdrop
      data-slot="sheet-backdrop"
      {...mergeProps({ className: "strawberry-sheet-backdrop" }, props)}
    />
  );
}

export namespace SheetViewport {
  export interface Variant {
    side: "right" | "left" | "top" | "bottom";
    inset: boolean;
  }
  export interface Props extends Sheet.Viewport.Props, Partial<Variant> {}
}
export function SheetViewport({ side, inset = false, ...props }: SheetViewport.Props) {
  return (
    <Sheet.Viewport
      data-slot="sheet-viewport"
      data-inset={!inset ? undefined : ""}
      data-side={side}
      {...mergeProps({ className: "strawberry-sheet-viewport" }, props)}
    />
  );
}

export namespace SheetPopup {
  export interface Variant {
    showCloseButton?: boolean;
    side?: "right" | "left" | "top" | "bottom";
    inset?: boolean;
  }
  export interface Props extends Sheet.Popup.Props, Partial<Variant> {}
}
export function SheetPopup({
  children,
  showCloseButton = true,
  side,
  inset = false,
  ...props
}: SheetPopup.Props) {
  return (
    <SheetPortal>
      <SheetBackdrop />
      <SheetViewport inset={inset} side={side}>
        <Sheet.Popup
          data-slot="sheet-popup"
          data-side={side}
          {...mergeProps({ className: "strawberry-sheet-popup" }, props)}
        >
          {children}
          {showCloseButton && (
            <Sheet.Close
              aria-label="Close"
              className="absolute end-2 top-2"
              render={<Button square variant="ghost" />}
            >
              <Xmark />
            </Sheet.Close>
          )}
        </Sheet.Popup>
      </SheetViewport>
    </SheetPortal>
  );
}

export namespace SheetHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}

export function SheetHeader(props: SheetHeader.Props) {
  return (
    <div
      data-slot="sheet-header"
      {...mergeProps({ className: "strawberry-sheet-header" }, props)}
    />
  );
}

export namespace SheetFooter {
  export interface Variant {
    variant: "default" | "bare";
  }
  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function SheetFooter({ variant, ...props }: SheetFooter.Props) {
  return (
    <div
      data-variant={variant}
      data-slot="sheet-footer"
      {...mergeProps({ className: "strawberry-sheet-footer" }, props)}
    />
  );
}

export namespace SheetTitle {
  export interface Props extends Sheet.Title.Props {}
}
export function SheetTitle(props: SheetTitle.Props) {
  return (
    <Sheet.Title
      data-slot="sheet-title"
      {...mergeProps({ className: "strawberry-sheet-title" }, props)}
    />
  );
}

export namespace SheetDescription {
  export interface Props extends Sheet.Description.Props {}
}
export function SheetDescription(props: SheetDescription.Props) {
  return (
    <Sheet.Description
      data-slot="sheet-description"
      {...mergeProps({ className: "strawberry-sheet-description" }, props)}
    />
  );
}

export namespace SheetPanel {
  export interface Variant {
    scrollFade: boolean;
  }
  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function SheetPanel({ scrollFade = true, ...props }: SheetPanel.Props) {
  return (
    <ScrollArea.Root scrollFade={scrollFade}>
      <div
        data-slot="sheet-panel"
        {...mergeProps({ className: "strawberry-sheet-panel" }, props)}
      />
    </ScrollArea.Root>
  );
}
