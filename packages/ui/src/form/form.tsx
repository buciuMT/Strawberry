import { mergeProps } from "@base-ui/react";
import { Form as FormPrimitive } from "@base-ui/react/form";

export namespace Form {
  export interface Props extends FormPrimitive.Props {}
}
export function Form(props: Form.Props) {
  return (
    <FormPrimitive
      data-slot="form"
      {...mergeProps({ className: "strawberry-form" }, props)}
    />
  );
}
