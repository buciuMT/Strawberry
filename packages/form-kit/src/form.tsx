import { Button, Form } from "@strawberry/ui";
import { useFormContext } from "./context";

export function FormRoot(props: Form.Props) {
  const form = useFormContext();

  return (
    <Form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
      {...props}
    />
  );
}

export function FormSubmit({ disabled = false, ...props }: Button.Props) {
  const form = useFormContext();

  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button type="submit" disabled={isSubmitting || disabled} {...props} />
      )}
    </form.Subscribe>
  );
}
