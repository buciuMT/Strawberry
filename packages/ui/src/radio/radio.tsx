import { mergeProps, Radio, RadioGroup as RadioGroupPrimitive } from "@base-ui/react";

export namespace RadioGroup {
  export interface Props extends RadioGroupPrimitive.Props {}
}
export function RadioGroup(props: RadioGroup.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      {...mergeProps({ className: "strawberry-radio-group" }, props)}
    />
  );
}

export namespace RadioItem {
  export interface Props extends Radio.Root.Props {}
}
export function RadioItem({ value, ...props }: RadioItem.Props) {
  return (
    <Radio.Root
      value={value}
      data-slot="radio"
      {...mergeProps({ className: "strawberry-radio-item" }, props)}
    >
      <Radio.Indicator
        className="strawberry-radio-indicator"
        data-slot="radio-indicator"
      />
    </Radio.Root>
  );
}
