import {
  Checkbox,
  CheckboxGroup as CheckboxGroupPrimitive,
  mergeProps,
} from "@base-ui/react";

import Check from "~icons/iconoir/check";
import Minus from "~icons/iconoir/minus";

export namespace CheckboxGroup {
  export interface Props extends CheckboxGroupPrimitive.Props {}
}
export function CheckboxGroup(props: CheckboxGroup.Props) {
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      {...mergeProps({ className: "strawberry-checkbox-group" }, props)}
    />
  );
}

export namespace CheckboxItem {
  export interface Props extends Checkbox.Root.Props {}
}
export function CheckboxItem(props: CheckboxItem.Props) {
  return (
    <Checkbox.Root
      data-slot="checkbox"
      {...mergeProps({ className: "strawberry-checkbox-item" }, props)}
    >
      <Checkbox.Indicator
        className="strawberry-checkbox-indicator"
        data-slot="checkbox-indicator"
        render={(props, state) => (
          <span {...props}>{state.indeterminate ? <Minus /> : <Check />}</span>
        )}
      />
    </Checkbox.Root>
  );
}
