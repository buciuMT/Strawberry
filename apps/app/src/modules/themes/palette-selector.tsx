import { Badge, Select } from "@strawberry/ui";
import { objectValues } from "@strawberry/utils";
import { ClientOnly } from "@tanstack/react-router";
import { type Palette, palettes, theme } from ".";

const options = {
  [palettes.coffee]: { label: "Coffee", value: palettes.coffee },
  [palettes.strawberry]: { label: "Strawberry", value: palettes.strawberry },
  [palettes.blueberry]: { label: "Blueberry", value: palettes.blueberry },
  [palettes.raspberry]: { label: "Raspberry", value: palettes.raspberry },
  [palettes.blackberry]: { label: "Blackberry", value: palettes.blackberry },
  [palettes.cloudberry]: { label: "Cloudberry", value: palettes.cloudberry },
  [palettes.gooseberry]: { label: "Gooseberry", value: palettes.gooseberry },
} as const;

const items = objectValues(options);

export function PaletteSelector(props: Select.Trigger.Props) {
  const ctx = theme.use();

  return (
    <Select.Root
      value={ctx.palette}
      onValueChange={(val) => ctx.setPalette(val ?? "strawberry")}
      items={items}
    >
      <Select.Trigger size="sm" {...props}>
        <Select.Value />
        {/*<Select.Value>
          {(val: Palette) => <Inner {...options[val]} className="justify-start" />}
        </Select.Value>*/}
      </Select.Trigger>
      <Select.Popup alignItemWithTrigger>
        {items.map((it) => (
          <Select.Item key={it.value} value={it.value}>
            <Inner {...it} />
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  );
}

function Inner(props: { label: string; value: string; className?: string }) {
  return (
    <span
      // data-palette={props.value}
      data-theme="dark"
      className={`flex items-center gap-2 ${props.className}`}
    >
      <Badge
        variant="outline"
        className="border-surface-6 bg-surface-3 py-1 text-surface-12"
      >
        Aa
      </Badge>
      {props.label}
    </span>
  );
}
