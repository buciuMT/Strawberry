import { mergeProps, ScrollArea } from "@base-ui/react";

export namespace ScrollAreaRoot {
  export interface Variant {
    scrollFade: boolean;
    scrollbarGutter: boolean;
  }

  export interface Props extends ScrollArea.Root.Props, Partial<Variant> {}
}
export function ScrollAreaRoot({
  children,
  scrollFade = false,
  scrollbarGutter = false,
  ...props
}: ScrollAreaRoot.Props) {
  return (
    <ScrollArea.Root {...mergeProps({ className: "strawberry-scroll-area-root" }, props)}>
      <ScrollArea.Viewport
        data-slot="scroll-area-viewport"
        data-scroll-fade={scrollFade ? "" : undefined}
        data-scrollbar-gutter={scrollbarGutter ? "" : undefined}
        className="strawberry-scroll-area-viewport"
      >
        {children}
      </ScrollArea.Viewport>

      <ScrollAreaBar orientation="vertical" />
      <ScrollAreaBar orientation="horizontal" />

      <ScrollArea.Corner data-slot="scroll-area-corner" />
    </ScrollArea.Root>
  );
}

export namespace ScrollAreaBar {
  export interface Props extends ScrollArea.Scrollbar.Props {}
}
export function ScrollAreaBar(props: ScrollAreaBar.Props) {
  return (
    <ScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      {...mergeProps({ className: "strawberry-scroll-area-bar" }, props)}
    >
      <ScrollArea.Thumb data-slot="scroll-area-thumb" />
    </ScrollArea.Scrollbar>
  );
}
