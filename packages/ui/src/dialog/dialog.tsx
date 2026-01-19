import { Dialog, mergeProps } from "@base-ui/react";

import Xmark from "~icons/iconoir/xmark";

import { Button, ScrollArea } from "..";

export namespace DialogRoot {
  export interface Props extends Dialog.Root.Props {}
}
export const DialogRoot = Dialog.Root;

export namespace DialogTrigger {
  export interface Props extends Dialog.Trigger.Props {}
}
export function DialogTrigger(props: DialogTrigger.Props) {
  return <Dialog.Trigger data-slot="dialog-trigger" {...props} />;
}

export namespace DialogPortal {
  export interface Props extends Dialog.Portal.Props {}
}
export function DialogPortal(props: DialogPortal.Props) {
  return <Dialog.Portal {...props} />;
}

export namespace DialogClose {
  export interface Props extends Dialog.Close.Props {}
}
export function DialogClose(props: DialogClose.Props) {
  return <Dialog.Close data-slot="dialog-close" {...props} />;
}

export namespace DialogBackdrop {
  export interface Props extends Dialog.Backdrop.Props {}
}
export function DialogBackdrop(props: DialogBackdrop.Props) {
  return (
    <Dialog.Backdrop
      data-slot="dialog-backdrop"
      {...mergeProps({ className: "strawberry-dialog-backdrop" }, props)}
    />
  );
}

export namespace DialogViewport {
  export interface Props extends Dialog.Viewport.Props {}
}
export function DialogViewport(props: DialogViewport.Props) {
  return (
    <Dialog.Viewport
      data-slot="dialog-viewport"
      {...mergeProps({ className: "strawberry-dialog-viewport" }, props)}
    />
  );
}

export namespace DialogPopup {
  export interface Variant {
    showCloseButton: boolean;
  }
  export interface Props extends Dialog.Popup.Props, Partial<Variant> {}
}
export function DialogPopup({
  children,
  showCloseButton = true,
  ...props
}: DialogPopup.Props) {
  return (
    <DialogPortal>
      <DialogBackdrop />

      <DialogViewport>
        <Dialog.Popup
          data-slot="dialog-popup"
          {...mergeProps({ className: "strawberry-dialog-popup" }, props)}
        >
          {children}
          {showCloseButton && (
            <Dialog.Close
              data-slot="dialog-close"
              aria-label="Close"
              className="strawberry-dialog-close"
              render={<Button variant="ghost" size="sm" square />}
            >
              <Xmark />
            </Dialog.Close>
          )}
        </Dialog.Popup>
      </DialogViewport>
    </DialogPortal>
  );
}

export namespace DialogHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function DialogHeader(props: DialogHeader.Props) {
  return (
    <div
      data-slot="dialog-header"
      {...mergeProps({ className: "strawberry-dialog-header" }, props)}
    />
  );
}

export namespace DialogFooter {
  export interface Variant {
    variant: "default" | "bare";
  }
  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function DialogFooter({ variant, ...props }: DialogFooter.Props) {
  return (
    <div
      data-slot="dialog-footer"
      data-variant={variant}
      {...mergeProps({ className: "strawberry-dialog-footer" }, props)}
    />
  );
}

export namespace DialogTitle {
  export interface Props extends Dialog.Title.Props {}
}
export function DialogTitle(props: DialogTitle.Props) {
  return (
    <Dialog.Title
      data-slot="dialog-title"
      {...mergeProps({ className: "strawberry-dialog-title" }, props)}
    />
  );
}

export namespace DialogDescription {
  export interface Props extends Dialog.Description.Props {}
}
export function DialogDescription(props: DialogDescription.Props) {
  return (
    <Dialog.Description
      data-slot="dialog-description"
      {...mergeProps({ className: "strawberry-dialog-description" }, props)}
    />
  );
}

export namespace DialogPanel {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function DialogPanel(props: DialogPanel.Props) {
  return (
    <ScrollArea.Root>
      <div
        data-slot="dialog-panel"
        className="px-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-header])]:pt-1 in-[[data-slot=dialog-popup]:not(:has([data-slot=dialog-header]))]:pt-6 in-[[data-slot=dialog-popup]:not(:has([data-slot=dialog-footer]))]:pb-6! in-[[data-slot=dialog-popup]:not(:has([data-slot=dialog-footer].border-t))]:pb-1 pb-6"
        {...mergeProps({ className: "strawberry-dialog-panel" }, props)}
      />
    </ScrollArea.Root>
  );
}
