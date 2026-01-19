import { Toast, type ToastManagerAddOptions, type ToastObject } from "@base-ui/react";
import { exhaustive } from "@strawberry/utils";

import CheckCircle from "~icons/iconoir/check-circle";
import InfoCircle from "~icons/iconoir/info-circle";
import WarningCircle from "~icons/iconoir/warning-circle";
import WarningTriangle from "~icons/iconoir/warning-triangle";

import { Button, Spinner } from "..";

export const manager = Toast.createToastManager();

const anchoredInner = Toast.createToastManager();
export const anchored = {
  ...anchoredInner,
  addTooltip: <Data extends object>(options: ToastManagerAddOptions<Data>) =>
    anchoredInner.add({ ...options, data: { tooltipStyle: true, ...options.data } }),
};

export const type = {
  error: "error",
  info: "info",
  success: "success",
  warning: "warning",
  loading: "loading",
} as const;

export type Type = keyof typeof type;

type BlockPosition = "top" | "bottom";
type InlinePosition = "left" | "center" | "right";
export type Position = `${BlockPosition}-${InlinePosition}`;

export namespace ToastProvider {
  export interface Variant {
    position: Position;
  }

  export interface Props extends Toast.Provider.Props, Partial<Variant> {}
}
export function ToastProvider({
  children,
  position = "bottom-right",
  ...props
}: ToastProvider.Props) {
  return (
    <Toast.Provider toastManager={manager} {...props}>
      {children}
      <Toasts position={position} />
    </Toast.Provider>
  );
}

const direction = { left: "left", right: "right", down: "down", up: "up" } as const;

function swipeDirection(position: Position) {
  switch (position) {
    case "top-left":
      return [direction.left, direction.up];
    case "top-center":
      return [direction.up];
    case "top-right":
      return [direction.right, direction.up];
    case "bottom-left":
      return [direction.left, direction.down];
    case "bottom-center":
      return [direction.down];
    case "bottom-right":
      return [direction.right, direction.down];
    default:
      exhaustive(position);
  }
}

function Toasts(props: Required<Pick<ToastProvider.Props, "position">>) {
  const ctx = Toast.useToastManager();

  return (
    <Toast.Portal data-slot="toast-poartal">
      <Toast.Viewport
        className="strawberry-toast-viewport"
        data-position={props.position}
        data-slot="toast-viewport"
      >
        {ctx.toasts.map((toast) => (
          <Toast.Root
            className="strawberry-toast"
            data-position={props.position}
            key={toast.id}
            swipeDirection={swipeDirection(props.position)}
            toast={toast}
          >
            <ToastInner toast={toast} />
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export namespace ToastAnchoredProvider {
  export interface Props extends Toast.Provider.Props {}
}
export function ToastAnchoredProvider({
  children,
  ...props
}: ToastAnchoredProvider.Props) {
  return (
    <Toast.Provider toastManager={anchored} {...props}>
      {children}
      <AnchoredToasts />
    </Toast.Provider>
  );
}

function isAnchoredToastData(data: unknown): data is { tooltipStyle?: boolean } {
  return typeof data === "object" && data !== null && "tooltipStyle" in data;
}

function parseAnchoredToastData(data: unknown) {
  if (isAnchoredToastData(data)) {
    return { success: true, data } as const;
  }

  return { success: false, data: null } as const;
}

function AnchoredToasts() {
  const ctx = Toast.useToastManager();

  return (
    <Toast.Portal data-slot="toast-portal-anchored">
      <Toast.Viewport
        className="strawberry-toast-viewport-anchored"
        data-slot="toast-viewport-anchored"
      >
        {ctx.toasts.map((toast) => {
          if (!toast.positionerProps?.anchor) {
            return null;
          }

          const tooltipStyle =
            parseAnchoredToastData(toast.data)?.data?.tooltipStyle ?? false;

          return (
            <Toast.Positioner
              className="strawberry-toast-positioner"
              data-slot="toast-positioner"
              key={toast.id}
              sideOffset={toast.positionerProps.sideOffset ?? 4}
              toast={toast}
            >
              <Toast.Root
                className="strawberry-toast-popup"
                data-slot="toast-popup"
                toast={toast}
              >
                {tooltipStyle ? (
                  <Toast.Content className="strawberry-toast-tooltip">
                    <Toast.Title data-slot="toast-title" />
                  </Toast.Content>
                ) : (
                  <ToastInner toast={toast} />
                )}
              </Toast.Root>
            </Toast.Positioner>
          );
        })}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

function Icon({ type: _type, ...props }: React.ComponentProps<"svg"> & { type?: Type }) {
  return (
    <div className="strawberry-toast-icon" data-slot="toast-icon">
      {
        /* biome-ignore format: i think this is more readable */
        _type === type.error   ? <WarningCircle {...props} />   :
        _type === type.info    ? <InfoCircle {...props} />      :
        _type === type.success ? <CheckCircle {...props} />     :
        _type === type.warning ? <WarningTriangle {...props} /> :
        _type === type.loading ? <Spinner {...props} /> :
        null
      }
    </div>
  );
}

function ToastInner<Data extends object>(props: { toast: ToastObject<Data> }) {
  return (
    <Toast.Content className="strawberry-toast-content">
      <div>
        <Icon type={props.toast.type as Type} />

        <div className="strawberry-toast-content-container">
          <Toast.Title className="strawberry-toast-title" data-slot="toast-title" />
          <Toast.Description data-slot="toast-description" />
        </div>
      </div>
      {props.toast.actionProps && (
        <Toast.Action render={<Button size="xs" />} data-slot="toast-action">
          {props.toast.actionProps.children}
        </Toast.Action>
      )}
    </Toast.Content>
  );
}
