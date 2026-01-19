import { Field, mergeProps } from "@base-ui/react";
import React from "react";

import { Label, Separator, Text } from "..";

export namespace FieldGroup {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FieldGroup(props: FieldGroup.Props) {
  return (
    <div
      data-slot="field-group"
      {...mergeProps({ className: "strawberry-field-group" }, props)}
    />
  );
}

export namespace FieldRoot {
  export interface Variant {
    orientation: "vertical" | "horizontal" | "responsive";
    variant: "normal" | "card";
  }
  export interface Props extends Field.Root.Props, Partial<Variant> {}
}
export function FieldRoot({ orientation, variant, ...props }: FieldRoot.Props) {
  return (
    <Field.Root
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-variant={variant}
      {...mergeProps({ className: "strawberry-field-root" }, props)}
    />
  );
}

export namespace FieldContent {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FieldContent(props: FieldContent.Props) {
  return (
    <div
      data-slot="field-content"
      {...mergeProps({ className: "strawberry-field-content" }, props)}
    />
  );
}

export namespace FieldLabel {
  export type Props = Label.Props & Field.Label.Props & { required?: boolean };
}
export function FieldLabel({ required = false, children, ...props }: FieldLabel.Props) {
  return (
    <Label
      render={<Field.Label />}
      data-slot="field-label"
      {...mergeProps({ className: "strawberry-field-label" }, props)}
    >
      {children}
      {required && (
        <Text size="sm" className="strawberry-field-label-required">
          *
        </Text>
      )}
    </Label>
  );
}

export namespace FieldDescription {
  export type Props = Text.Props;
}
export function FieldDescription(props: FieldDescription.Props) {
  return (
    <Text
      data-slot="field-description"
      {...mergeProps(
        {
          as: "p",
          weight: "normal",
          variant: "normal",
          size: "sm",
          leading: "md",
          className: "strawberry-field-description",
        },
        props,
      )}
    />
  );
}

export namespace FieldError {
  export interface Props extends Field.Error.Props {
    errors?: Array<{ message?: string } | undefined>;
  }
}
export function FieldError({ children, errors, ...props }: FieldError.Props) {
  const content = React.useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = new Map(errors.map((error) => [error?.message, error]));

    return (
      <ul className="strawberry-field-error">
        {uniqueErrors
          .values()
          .map((err, idx) => err?.message && <li key={idx}>{err.message}</li>)
          .toArray()}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <Field.Error
      render={<Text as="div" size="sm" weight="normal" />}
      role="alert"
      data-slot="field-error"
      {...props}
    >
      {content}
    </Field.Error>
  );
}

export namespace FieldSeparator {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FieldSeparator({ children, ...props }: FieldSeparator.Props) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      {...mergeProps({ className: "strawberry-field-separator" }, props)}
    >
      <Separator />

      {children && (
        <span
          className="relative mx-auto block w-fit bg-background px-2 text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  );
}

export namespace FieldItem {
  export interface Props extends Field.Item.Props {}
}
export function FieldItem(props: FieldItem.Props) {
  return <Field.Item data-slot="field-item" {...props} />;
}
