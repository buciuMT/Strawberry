import { mergeProps } from "@base-ui/react";
import { AlertDialog } from "@base-ui/react/alert-dialog";

export namespace AlertDialogRoot {
  export interface Props extends AlertDialog.Root.Props {}
}
export function AlertDialogRoot(props: AlertDialogRoot.Props) {
  return <AlertDialog.Root data-slot="alert-dialog" {...props} />;
}

export namespace AlertDialogTrigger {
  export interface Props extends AlertDialog.Trigger.Props {}
}
export function AlertDialogTrigger(props: AlertDialogTrigger.Props) {
  return <AlertDialog.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

export namespace AlertDialogPortal {
  export interface Props extends AlertDialog.Portal.Props {}
}
export function AlertDialogPortal(props: AlertDialogPortal.Props) {
  return <AlertDialog.Portal {...props} />;
}

export namespace AlertDialogBackdrop {
  export interface Props extends AlertDialog.Backdrop.Props {}
}
export function AlertDialogBackdrop(props: AlertDialogBackdrop.Props) {
  return (
    <AlertDialog.Backdrop
      data-slot="alert-dialog-backdrop"
      {...mergeProps({ className: "strawberry-alert-dialog-backdrop" }, props)}
    />
  );
}

export namespace AlertDialogViewport {
  export interface Props extends AlertDialog.Viewport.Props {}
}
export function AlertDialogViewport(props: AlertDialogViewport.Props) {
  return (
    <AlertDialog.Viewport
      data-slot="alert-dialog-viewport"
      {...mergeProps({ className: "strawberry-alert-dialog-viewport" }, props)}
    />
  );
}

export namespace AlertDialogPopup {
  export interface Props extends AlertDialog.Popup.Props {}
}
export function AlertDialogPopup(props: AlertDialogPopup.Props) {
  return (
    <AlertDialogPortal>
      <AlertDialogBackdrop />

      <AlertDialogViewport>
        <AlertDialog.Popup
          data-slot="alert-dialog-popup"
          {...mergeProps({ className: "strawberry-alert-dialog-popup" }, props)}
        />
      </AlertDialogViewport>
    </AlertDialogPortal>
  );
}

export namespace AlertDialogHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertDialogHeader(props: AlertDialogHeader.Props) {
  return (
    <div
      data-slot="alert-dialog-header"
      {...mergeProps({ className: "strawberry-alert-dialog-header" }, props)}
    />
  );
}

export namespace AlertDialogFooter {
  export interface Variant {
    variant: "default" | "bare";
  }
  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function AlertDialogFooter({ variant, ...props }: AlertDialogFooter.Props) {
  return (
    <div
      data-slot="alert-dialog-footer"
      data-variant={variant}
      {...mergeProps({ className: "strawberry-alert-dialog-footer" }, props)}
    />
  );
}

export namespace AlertDialogTitle {
  export interface Props extends AlertDialog.Title.Props {}
}
export function AlertDialogTitle(props: AlertDialogTitle.Props) {
  return (
    <AlertDialog.Title
      data-slot="alert-dialog-title"
      {...mergeProps({ className: "strawberry-alert-dialog-title" }, props)}
    />
  );
}

export namespace AlertDialogDescription {
  export interface Props extends AlertDialog.Description.Props {}
}
export function AlertDialogDescription(props: AlertDialogDescription.Props) {
  return (
    <AlertDialog.Description
      data-slot="alert-dialog-description"
      {...mergeProps({ className: "strawberry-alert-dialog-description" }, props)}
    />
  );
}

export namespace AlertDialogClose {
  export interface Props extends AlertDialog.Close.Props {}
}
export function AlertDialogClose(props: AlertDialogClose.Props) {
  return <AlertDialog.Close data-slot="alert-dialog-close" {...props} />;
}
