import { mergeProps, Separator as SeparatorPrimitive } from "@base-ui/react";

export namespace Separator {
  export interface Props extends SeparatorPrimitive.Props {}
}
export function Separator({ orientation, ...props }: Separator.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      // data-orienttion={orientation}
      orientation={orientation}
      {...mergeProps({ className: "strawberry-separator" }, props)}
    />
  );
}
