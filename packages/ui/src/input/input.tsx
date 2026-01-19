import { Input as InputPrimitive, mergeClassNames } from "@base-ui/react";

export namespace Input {
  export interface Variant {
    size: "sm" | "md" | "lg";
    unstyled: boolean;
  }

  export interface Props
    extends Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, "size">,
      Partial<Variant> {}
}
export function Input({ className, size, unstyled = false, ...props }: Input.Props) {
  return (
    <span
      className={mergeClassNames(
        !unstyled ? "strawberry-input-control" : "",
        className as string,
      )}
      data-slot="input-control"
    >
      <InputPrimitive
        className="strawberry-input"
        data-slot="input"
        data-size={size}
        {...props}
      />
    </span>
  );
}
