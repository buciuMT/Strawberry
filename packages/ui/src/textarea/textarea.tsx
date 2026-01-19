import { Field, mergeClassNames, mergeProps } from "@base-ui/react";
import type React from "react";

export namespace Textarea {
  export interface Variant {
    size: "sm" | "md" | "lg";
    unstyled: boolean;
  }
  export interface Props extends React.ComponentProps<"textarea">, Partial<Variant> {}
}
export function Textarea({
  className,
  size,
  unstyled = false,
  ...props
}: Textarea.Props) {
  return (
    <span
      className={mergeClassNames(
        !unstyled ? "strawberry-textarea-control" : "",
        className as string,
      )}
      data-slot="textarea-control"
    >
      <Field.Control
        render={(defaultProps) => (
          <textarea
            data-slot="textarea"
            data-size={size}
            {...mergeProps({ ...defaultProps, className: "strawberry-textarea" }, props)}
          />
        )}
      />
    </span>
  );
}
