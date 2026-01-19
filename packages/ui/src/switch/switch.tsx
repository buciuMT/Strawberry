import { mergeProps } from "@base-ui/react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

export namespace Switch {
  export interface Props extends SwitchPrimitive.Root.Props {}
}
export function Switch(props: Switch.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      {...mergeProps({ className: "strawberry-switch-root" }, props)}
    >
      <SwitchPrimitive.Thumb
        // className={cn(
        //   "pointer-events-none block size-5 rounded-full bg-background shadow-sm transition-[translate,width] group-active/switch:not-data-disabled:w-5.5 data-checked:translate-x-4 data-unchecked:translate-x-0 data-checked:group-active/switch:translate-x-3.5 sm:size-4 sm:data-checked:translate-x-3 sm:group-active/switch:not-data-disabled:w-4.5 sm:data-checked:group-active/switch:translate-x-2.5",
        // )}
        className="strawberry-switch-thumb"
        data-slot="switch-thumb"
      />
    </SwitchPrimitive.Root>
  );
}
