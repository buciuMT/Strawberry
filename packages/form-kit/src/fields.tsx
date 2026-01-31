import {
  Autocomplete,
  Checkbox,
  Combobox,
  Field,
  Input,
  Radio,
  Select,
  Slider,
  Switch,
} from "@strawberry/ui";
import { useFieldContext } from "./context";

export function FieldRoot({ children, ...props }: Field.Root.Props) {
  const field = useFieldContext();

  return (
    <Field.Root
      name={field.name}
      invalid={!field.state.meta.isValid}
      dirty={field.state.meta.isDirty}
      touched={field.state.meta.isTouched}
      {...props}
    >
      {children}
      <Field.Error
        match={!field.state.meta.isValid}
        errors={field.state.meta.errors}
      />
    </Field.Root>
  );
}

export function FieldCard(props: Field.Root.Props) {
  return (
    <FieldRoot
      render={<Field.Label />}
      orientation="horizontal"
      variant="card"
      {...props}
    />
  );
}

export function FieldInput(props: Input.Props) {
  const field = useFieldContext<
    string | number | readonly string[] | undefined
  >();

  return (
    <Input
      value={field.state.value}
      onValueChange={field.handleChange}
      onBlur={field.handleBlur}
      {...props}
    />
  );
}

export function FieldCombobox<
  Value,
  Multiple extends boolean | undefined = false,
>(props: Combobox.Root.Props<Value, Multiple>) {
  const field = useFieldContext<Combobox.Root.ValueType<
    Value,
    Multiple
  > | null>();

  return (
    <Combobox.Root
      value={field.state.value}
      onValueChange={field.handleChange}
      {...props}
    />
  );
}

export function FieldAutocomplete<T>(props: Autocomplete.Root.Props<T>) {
  const field = useFieldContext<string | number | readonly string[]>();

  return (
    // @ts-expect-error
    <Autocomplete.Root<T>
      value={field.state.value}
      onValueChange={field.handleChange}
      {...props}
    />
  );
}

export function FieldSelect<
  Value,
  Multiple extends boolean | undefined = false,
>(props: Select.Root.Props<Value, Multiple>) {
  const field = useFieldContext<Select.Root.ValueType<Value, Multiple>>();

  return (
    <Select.Root
      value={field.state.value}
      onValueChange={(v) =>
        field.handleChange(v as Select.Root.ValueType<Value, Multiple>)
      }
      {...props}
    />
  );
}

export function FieldSlider(props: Slider.Root.Props) {
  const field = useFieldContext<number | readonly number[]>();

  return (
    <Slider.Root
      value={field.state.value}
      onValueChange={field.handleChange}
      onValueCommitted={field.handleChange}
      {...props}
    />
  );
}

export function FieldRadioGroup<T>(
  props: Omit<Radio.Group.Props, "value" | "onValueChange"> & {
    value?: T;
    onValueChange?: (value: T) => void;
  },
) {
  const field = useFieldContext<T>();

  return (
    <Radio.Group
      value={field.state.value}
      // biome-ignore lint/suspicious/noExplicitAny: We need to cast here
      onValueChange={field.handleChange as any}
      {...props}
    />
  );
}

export function FieldSwitch(props: Switch.Props) {
  const field = useFieldContext<boolean>();

  return (
    <Switch
      checked={field.state.value}
      onCheckedChange={field.handleChange}
      onBlur={field.handleBlur}
      {...props}
    />
  );
}

export function FieldCheckboxGroup(props: Checkbox.Group.Props) {
  const field = useFieldContext<string[]>();

  return (
    <Checkbox.Group
      value={field.state.value}
      onValueChange={field.handleChange}
      {...props}
    />
  );
}

export function FieldCheckbox(props: Checkbox.Item.Props) {
  const field = useFieldContext();

  return <Checkbox.Item onBlur={field.handleBlur} {...props} />;
}
