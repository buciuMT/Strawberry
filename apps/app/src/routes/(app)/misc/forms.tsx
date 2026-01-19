import { formkit } from "@strawberry/form-kit";
import {
  Autocomplete,
  Card,
  Combobox,
  Field,
  Fieldset,
  Radio,
  Select,
  Slider,
  Text,
} from "@strawberry/ui";
import { formOptions, revalidateLogic } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import * as v from "valibot";

export const Route = createFileRoute("/(app)/misc/forms")({
  component: RouteComponent,
});

function RouteComponent() {
  const form = formkit.use({
    ...opts,
    onSubmit: ({ value }) => {
      console.debug({ value });
    },
  });

  return (
    <div className="flex min-h-dvh items-center justify-center overflow-auto">
      <form.AppForm>
        <Card.Root className="w-[clamp(26rem,100%,36rem)]">
          <Card.Panel>
            <form.Root>
              <Field.Group>
                <form.AppField name="serverName">
                  {(field) => (
                    <field.Root orientation="responsive">
                      <Field.Content>
                        <Field.Label required>Server name</Field.Label>
                        <Field.Description>
                          Must be 3 or more characters long
                        </Field.Description>
                      </Field.Content>

                      <field.Input type="text" placeholder="e.g. api-server-01" />
                    </field.Root>
                  )}
                </form.AppField>

                <form.AppField name="region">
                  {(field) => (
                    <field.Root orientation="responsive">
                      <field.Combobox items={REGIONS}>
                        <Field.Content>
                          <Field.Label required>Region</Field.Label>
                        </Field.Content>

                        <Combobox.Input
                          onBlur={field.handleBlur}
                          showClear
                          placeholder="e.g. eu-central-1"
                        />

                        <Combobox.Popup>
                          <Combobox.Empty>No matches</Combobox.Empty>
                          <Combobox.List>
                            {(region: string) => (
                              <Combobox.Item key={region} value={region}>
                                {region}
                              </Combobox.Item>
                            )}
                          </Combobox.List>
                        </Combobox.Popup>
                      </field.Combobox>
                    </field.Root>
                  )}
                </form.AppField>

                <form.AppField name="containerImage">
                  {(field) => (
                    <field.Root orientation="responsive">
                      <field.Autocomplete
                        items={IMAGES}
                        mode="both"
                        itemToStringValue={(it: { url: string }) => it.url}
                      >
                        <Field.Content>
                          <Field.Label required>Container image</Field.Label>
                          <Field.Description>
                            Enter a registry URL with optional tags
                          </Field.Description>
                        </Field.Content>

                        <Autocomplete.Input
                          placeholder="e.g. docker.io/library/node:latest"
                          onBlur={field.handleBlur}
                        />

                        <Autocomplete.Popup>
                          <Autocomplete.List>
                            {(image) => (
                              <Autocomplete.Item
                                key={image.url}
                                value={image}
                                className="flex-col items-start"
                              >
                                <Text
                                  size="md"
                                  leading="lg"
                                  variant="contrast"
                                  weight="plus"
                                >
                                  {image.name}
                                </Text>
                                <Text size="xs" font="mono" className="truncate">
                                  {image.url}
                                </Text>
                              </Autocomplete.Item>
                            )}
                          </Autocomplete.List>
                        </Autocomplete.Popup>
                      </field.Autocomplete>
                    </field.Root>
                  )}
                </form.AppField>

                <form.AppField name="serverType">
                  {(field) => (
                    <field.Root orientation="responsive">
                      <Field.Content>
                        <Field.Label required>Server type</Field.Label>
                      </Field.Content>

                      <field.Select items={SERVER_TYPES_ALL}>
                        <Select.Trigger onBlur={field.handleBlur}>
                          <Select.Value />
                        </Select.Trigger>

                        <Select.Popup>
                          {SERVER_TYPES_ALL.map(({ label, value }) => (
                            <Select.Item key={value} value={value}>
                              {label}
                            </Select.Item>
                          ))}
                        </Select.Popup>
                      </field.Select>
                    </field.Root>
                  )}
                </form.AppField>
              </Field.Group>

              <Field.Separator />

              <form.AppField name="scalingThreshold">
                {(field) => (
                  <field.Root>
                    <Fieldset.Root
                      render={
                        <field.Slider
                          thumbAlignment="edge"
                          min={0}
                          max={1}
                          step={0.01}
                          format={{
                            style: "percent",
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                          }}
                        />
                      }
                    >
                      <div className="flex items-baseline justify-between gap-1">
                        <Fieldset.Legend size="sm">Scaling threshold</Fieldset.Legend>
                        <Text
                          size="xs"
                          font="mono"
                          leading="sm"
                          render={<Slider.Value />}
                        />
                      </div>
                    </Fieldset.Root>
                  </field.Root>
                )}
              </form.AppField>

              <form.AppField name="storageType">
                {(field) => (
                  <field.Root>
                    <Fieldset.Root className="flex-row" render={<field.RadioGroup />}>
                      <Fieldset.Legend size="sm" className="-mt-px">
                        Storage type
                      </Fieldset.Legend>
                      {STORAGE_TYPE.map((it) => (
                        <Field.Item key={it}>
                          <Field.Label className="uppercase">
                            <Radio.Item value={it} />

                            {it}
                          </Field.Label>
                        </Field.Item>
                      ))}
                    </Fieldset.Root>
                  </field.Root>
                )}
              </form.AppField>

              <form.AppField name="restartOnFailure">
                {(field) => (
                  <field.Card>
                    <Field.Content>
                      <Text weight="plus" size="sm" variant="contrast" leading="sm">
                        Restart on failure
                      </Text>

                      <Field.Description size="xs">
                        Restart the server if it fails.
                      </Field.Description>
                    </Field.Content>

                    <field.Switch />
                  </field.Card>
                )}
              </form.AppField>

              <form.AppField name="allowedNetworkProtocols">
                {(field) => (
                  <field.Root>
                    <Fieldset.Root className="gap-1" render={<field.CheckboxGroup />}>
                      <Fieldset.Legend size="sm">
                        Allowed network protocols
                      </Fieldset.Legend>

                      <div className="flex gap-4">
                        {NETWORK_PROTOCOLS.map((it) => (
                          <Field.Item key={it}>
                            <Field.Label className="uppercase">
                              <field.Checkbox value={it} />
                              {it}
                            </Field.Label>
                          </Field.Item>
                        ))}
                      </div>
                    </Fieldset.Root>
                  </field.Root>
                )}
              </form.AppField>

              <form.Submit variant="normal" className="mt-4 w-full font-medium">
                Launch server
              </form.Submit>
            </form.Root>
          </Card.Panel>
        </Card.Root>
      </form.AppForm>
    </div>
  );
}

function cartesian<T extends string[][]>(...arrays: T): string[][] {
  return arrays.reduce<string[][]>(
    (acc, curr) => acc.flatMap((a) => curr.map((b) => [...a, b])),
    [[]],
  );
}

const REGIONS = cartesian(
  ["us", "eu", "ap"],
  ["central", "east", "west"],
  ["1", "2", "3"],
).map((part) => part.join("-"));

const IMAGES = [
  "nginx:1.29-alpine",
  "node:22-slim",
  "postgres:18",
  "redis:8.2.2-alpine",
].map((name) => ({ url: `docker.io/library/${name}`, name }));

const SERVER_NAME_MIN_LENGTH = 3;

const SERVER_TYPES = cartesian(["t", "m"], ["1", "2"], ["small", "medium", "large"]).map(
  (part) => {
    const value = part.join(".").replace(".", "");
    return { label: value, value };
  },
);
const SERVER_TYPES_ALL = [{ label: "Select server type", value: null }, ...SERVER_TYPES];

const STORAGE_TYPE = ["ssd", "hdd"] as const;
const NETWORK_PROTOCOLS = ["http", "https", "ssh"] as const;

const FormSchema = v.object({
  serverName: v.pipe(
    v.string(),
    v.trim(),
    v.nonEmpty("This is a required field."),
    v.minLength(SERVER_NAME_MIN_LENGTH, `At least ${SERVER_NAME_MIN_LENGTH} characters.`),
  ),
  region: v.pipe(
    v.nullable(v.string()),
    v.picklist(REGIONS, "This is a required field."),
  ),
  containerImage: v.pipe(v.string(), v.trim(), v.nonEmpty("This is a required field.")),
  serverType: v.pipe(
    v.nullable(v.string()),
    v.picklist(
      SERVER_TYPES.map((it) => it.value),
      "This is a required field.",
    ),
  ),
  scalingThreshold: v.tuple([
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  ]),
  storageType: v.picklist(STORAGE_TYPE),
  restartOnFailure: v.boolean(),
  allowedNetworkProtocols: v.array(v.picklist(NETWORK_PROTOCOLS)),
});
type DefaultValues = v.InferInput<typeof FormSchema>;
// biome-ignore lint/correctness/noUnusedVariables: <explanation>
type FormSchema = v.InferOutput<typeof FormSchema>;

const defaultValues = formkit.createDefaultValues<DefaultValues>({
  serverName: "",
  region: null,
  containerImage: "",
  serverType: null,
  scalingThreshold: [0.2, 0.8],
  storageType: STORAGE_TYPE[0],
  restartOnFailure: true,
  allowedNetworkProtocols: [],
});

const opts = formOptions({
  defaultValues: defaultValues(),
  validationLogic: revalidateLogic(),
  validators: { onDynamic: FormSchema },
});
