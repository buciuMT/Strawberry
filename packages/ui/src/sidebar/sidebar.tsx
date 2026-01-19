import { mergeProps, useRender } from "@base-ui/react";
import React from "react";

import Menu from "~icons/iconoir/menu";
import { Button, Input, Separator, Sheet, Tooltip } from "..";
import { useIsMobile } from "../use-is-mobile";

const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }
    },
    [setOpenProp, open],
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        {...mergeProps(
          {
            className: "group/sidebar-wrapper strawberry-sidebar-wrapper",
            style: {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            },
          },
          props,
        )}
      />
    </SidebarContext.Provider>
  );
}

export namespace SidebarRoot {
  export interface Variant {
    side: "left" | "right";
  }
  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function SidebarRoot({ side = "left", children, ...props }: SidebarRoot.Props) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (isMobile) {
    return (
      <Sheet.Root open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <Sheet.Popup
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          side={side}
          className="strawberry-sidebar-mobile"
          style={{ "--sidebar-width": SIDEBAR_WIDTH_MOBILE } as React.CSSProperties}
        >
          <Sheet.Header className="sr-only">
            <Sheet.Title>Sidebar</Sheet.Title>
            <Sheet.Description>Displays the mobile sidebar.</Sheet.Description>
          </Sheet.Header>

          <div className="strawberry-sidebar-mobile-wrapper">{children}</div>
        </Sheet.Popup>
      </Sheet.Root>
    );
  }

  return (
    <div
      className="group peer strawberry-sidebar-root"
      data-state={state}
      data-collapsible={state === "collapsed" ? "icon" : ""}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div data-slot="sidebar-gap" />

      <div
        data-slot="sidebar-container"
        data-side={side}
        {...mergeProps({ className: "strawberry-sidebar-container" }, props)}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="strawberry-sidebar-inner"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export namespace SidebarTrigger {
  export interface Props extends Button.Props {}
}
export function SidebarTrigger({ onClick, ...props }: SidebarTrigger.Props) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="sm"
      square
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <Menu />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

export namespace SidebarRail {
  export interface Props extends React.ComponentProps<"button"> {}
}
export function SidebarRail(props: SidebarRail.Props) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      {...mergeProps({ className: "strawberry-sidebar-rail" }, props)}
    />
  );
}

export namespace SidebarInset {
  export interface Props extends React.ComponentProps<"main"> {}
}
export function SidebarInset(props: SidebarInset.Props) {
  return (
    <main
      data-slot="sidebar-inset"
      {...mergeProps({ className: "strawberry-sidebar-inset" }, props)}
    />
  );
}

export namespace SidebarInput {
  export interface Props extends Input.Props {}
}
export function SidebarInput(props: SidebarInput.Props) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      {...mergeProps({ className: "strawberry-sidebar-input" }, props)}
    />
  );
}

export namespace SidebarHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function SidebarHeader(props: SidebarHeader.Props) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      {...mergeProps({ className: "strawberry-sidebar-header" }, props)}
    />
  );
}

export namespace SidebarFooter {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function SidebarFooter(props: SidebarFooter.Props) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      {...mergeProps({ className: "strawberry-sidebar-footer" }, props)}
    />
  );
}

export namespace SidebarSeparator {
  export interface Props extends Separator.Props {}
}
export function SidebarSeparator(props: Separator.Props) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      {...mergeProps({ className: "strawberry-sidebar-separator" }, props)}
    />
  );
}

export namespace SidebarContent {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function SidebarContent(props: SidebarContent.Props) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      {...mergeProps({ className: "strawberry-sidebar-content" }, props)}
    />
  );
}

export namespace SidebarGroup {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function SidebarGroup(props: SidebarGroup.Props) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      {...mergeProps({ className: "strawberry-sidebar-group" }, props)}
    />
  );
}

export namespace SidebarGroupLabel {
  export interface Props extends useRender.ComponentProps<"div"> {}
}
export function SidebarGroupLabel({ render, ...props }: SidebarGroupLabel.Props) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps({ className: "strawberry-sidebar-group-label" }, props),
    render,
    state: {
      slot: "sidebar-group-label",
      sidebar: "group-label",
    },
  });
}

// function SidebarGroupAction({
//   className,
//   render,
//   ...props
// }: useRender.ComponentProps<"button"> & React.ComponentProps<"button">) {
//   return useRender({
//     defaultTagName: "button",
//     props: mergeProps<"button">(
//       {
//         className: cn(
//           "absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-hidden ring-sidebar-ring transition-transform after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 group-data-[collapsible=icon]:hidden md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
//           className,
//         ),
//       },
//       props,
//     ),
//     render,
//     state: {
//       slot: "sidebar-group-action",
//       sidebar: "group-action",
//     },
//   });
// }

// function SidebarGroupContent({ className, ...props }: React.ComponentProps<"div">) {
//   return (
//     <div
//       data-slot="sidebar-group-content"
//       data-sidebar="group-content"
//       className={cn("w-full text-sm", className)}
//       {...props}
//     />
//   );
// }

export namespace SidebarMenu {
  export interface Props extends React.ComponentProps<"ul"> {}
}
export function SidebarMenu(props: SidebarMenu.Props) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      {...mergeProps({ className: "strawberry-sidebar-menu" }, props)}
    />
  );
}

// function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
//   return (
//     <li
//       data-slot="sidebar-menu-item"
//       data-sidebar="menu-item"
//       className={cn("group/menu-item relative", className)}
//       {...props}
//     />
//   );
// }

// const sidebarMenuButtonVariants = cva(
//   "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&_svg]:size-4 [&_svg]:shrink-0",
//   {
//     variants: {
//       variant: {
//         default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
//         outline:
//           "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
//       },
//       size: {
//         default: "h-8 text-sm",
//         sm: "h-7 text-xs",
//         lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
//       },
//     },
//     defaultVariants: {
//       variant: "default",
//       size: "default",
//     },
//   },
// );

export namespace SidebarMenuButton {
  export interface Variant {
    variant: "default" | "outline";
    size: "sm" | "md" | "lg";
    active: boolean;
    tooltip: string | React.ComponentProps<typeof Tooltip.Popup>;
  }

  export interface Props extends useRender.ComponentProps<"button">, Partial<Variant> {}
}
export function SidebarMenuButton({
  render,
  active,
  variant,
  size,
  tooltip,
  ...props
}: SidebarMenuButton.Props) {
  const { isMobile, state } = useSidebar();

  const comp = useRender({
    defaultTagName: "button",
    props: mergeProps<"button">({ className: "strawberry-sidebar-menu-button" }, props),
    render: tooltip ? Tooltip.Trigger : render,
    state: {
      slot: "peer/menu-button group/menu-button sidebar-menu-button",
      sidebar: "menu-button",
      size,
      variant,
      active,
    },
  });

  if (!tooltip) {
    return comp;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip.Root>
      {comp}
      <Tooltip.Popup
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip.Root>
  );
}

// function SidebarMenuAction({
//   className,
//   render,
//   showOnHover = false,
//   ...props
// }: useRender.ComponentProps<"button"> &
//   React.ComponentProps<"button"> & {
//     showOnHover?: boolean;
//   }) {
//   return useRender({
//     defaultTagName: "button",
//     props: mergeProps<"button">(
//       {
//         className: cn(
//           "absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-hidden ring-sidebar-ring transition-transform after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
//           showOnHover &&
//             "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-open:opacity-100 peer-data-active/menu-button:text-sidebar-accent-foreground md:opacity-0",
//           className,
//         ),
//       },
//       props,
//     ),
//     render,
//     state: {
//       slot: "sidebar-menu-action",
//       sidebar: "menu-action",
//     },
//   });
// }

// function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
//   return (
//     <div
//       data-slot="sidebar-menu-badge"
//       data-sidebar="menu-badge"
//       className={cn(
//         "pointer-events-none absolute right-1 flex flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 font-medium text-sidebar-foreground text-xs tabular-nums peer-hover/menu-button:text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 peer-data-active/menu-button:text-sidebar-accent-foreground",
//         className,
//       )}
//       {...props}
//     />
//   );
// }

// function SidebarMenuSkeleton({
//   className,
//   showIcon = false,
//   ...props
// }: React.ComponentProps<"div"> & {
//   showIcon?: boolean;
// }) {
//   // Random width between 50 to 90%.
//   const [width] = React.useState(() => {
//     return `${Math.floor(Math.random() * 40) + 50}%`;
//   });

//   return (
//     <div
//       data-slot="sidebar-menu-skeleton"
//       data-sidebar="menu-skeleton"
//       className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
//       {...props}
//     >
//       {showIcon && (
//         <Skeleton className="size-4 rounded-md" data-sidebar="menu-skeleton-icon" />
//       )}
//       <Skeleton
//         className="h-4 max-w-(--skeleton-width) flex-1"
//         data-sidebar="menu-skeleton-text"
//         style={
//           {
//             "--skeleton-width": width,
//           } as React.CSSProperties
//         }
//       />
//     </div>
//   );
// }

// function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
//   return (
//     <ul
//       data-slot="sidebar-menu-sub"
//       data-sidebar="menu-sub"
//       className={cn(
//         "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-sidebar-border border-l px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
//         className,
//       )}
//       {...props}
//     />
//   );
// }

// function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
//   return (
//     <li
//       data-slot="sidebar-menu-sub-item"
//       data-sidebar="menu-sub-item"
//       className={cn("group/menu-sub-item relative", className)}
//       {...props}
//     />
//   );
// }

// function SidebarMenuSubButton({
//   render,
//   size = "md",
//   isActive = false,
//   className,
//   ...props
// }: useRender.ComponentProps<"a"> &
//   React.ComponentProps<"a"> & {
//     size?: "sm" | "md";
//     isActive?: boolean;
//   }) {
//   return useRender({
//     defaultTagName: "a",
//     props: mergeProps<"a">(
//       {
//         className: cn(
//           "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-hidden ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-sidebar-accent data-[size=md]:text-sm data-[size=sm]:text-xs data-active:text-sidebar-accent-foreground group-data-[collapsible=icon]:hidden [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
//           className,
//         ),
//       },
//       props,
//     ),
//     render,
//     state: {
//       slot: "sidebar-menu-sub-button",
//       sidebar: "menu-sub-button",
//       size,
//       active: isActive,
//     },
//   });
// }
