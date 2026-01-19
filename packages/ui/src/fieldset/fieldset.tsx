import { Fieldset, mergeProps } from "@base-ui/react";

import { Heading } from "..";

export namespace FieldsetRoot {
  export interface Props extends Fieldset.Root.Props {}
}
export function FieldsetRoot(props: FieldsetRoot.Props) {
  return (
    <Fieldset.Root
      data-slot="fieldset"
      {...mergeProps({ className: "strawberry-fieldset-root" }, props)}
    />
  );
}

export namespace FieldsetLegend {
  export type Props = Fieldset.Legend.Props & Heading.Props;
}
export function FieldsetLegend(props: FieldsetLegend.Props) {
  return (
    <Heading
      render={<Fieldset.Legend />}
      data-slot="fieldset-legend"
      {...mergeProps({ size: "md", weight: "plus", variant: "contrast" }, props)}
    />
  );
}
