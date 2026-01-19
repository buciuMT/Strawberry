import { formkit } from "@strawberry/form-kit";
import {
  Button,
  Card,
  Field,
  Fieldset,
  Heading,
  Item,
  Radio,
  Separator,
  Text,
} from "@strawberry/ui";
import { objectValues } from "@strawberry/utils";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import { ClientOnly, createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import * as v from "valibot";

import { authClient } from "~/modules/auth/client";
import { auth } from "~/modules/auth/server";
import { theme } from "~/modules/themes";
import { ThemeToggle } from "~/modules/themes/toggle";

import FingerprintLockCircle from "~icons/iconoir/fingerprint-lock-circle";
import Ellipsis from "~icons/iconoir/more-horiz";

const listPasskeys = createServerFn().handler(async (opts) => {
  return await auth.api.listPasskeys({
    headers: getRequestHeaders(),
  });
});
function listPasskeysQueryOptions() {
  return queryOptions({
    queryKey: ["passkeys"],
    queryFn: listPasskeys,
  });
}

export const Route = createFileRoute("/(app)/settings")({
  loader: async (opts) => {
    await opts.context.query.ensureQueryData(listPasskeysQueryOptions());
  },
  component: RouteComponent,
});

const Schema = v.object({
  theme: theme.modeSchema,
  palette: theme.paletteSchema,
});
type DefaultValues = v.InferInput<typeof Schema>;

const defaultValues = formkit.createDefaultValues<DefaultValues>({
  theme: theme.modes.auto,
  palette: theme.palettes.strawberry,
});

function RouteComponent() {
  const ctx = theme.use();
  const form = formkit.use({ defaultValues: defaultValues() });

  return (
    <div className="m-4 flex flex-col gap-8">
      <Button className="max-w-min text-lg" variant="ghost" render={<Link to="/" />}>
        Back
      </Button>

      <ThemeToggle />

      <Passkeys />

      <form.AppForm>
        <Card.Root>
          <Card.Panel>
            <form.AppField
              name="theme"
              listeners={{ onChange: (it) => ctx.setMode(it.value) }}
            >
              {(field) => (
                <field.Root>
                  <Fieldset.Root render={<field.RadioGroup />}>
                    <Fieldset.Legend size="lg">Theme</Fieldset.Legend>

                    <div className="grid grid-cols-4 gap-4">
                      {objectValues(theme.modesOptions).map((it) => (
                        <Field.Item
                          key={it.value}
                          className="size-full flex-col"
                          render={<Field.Label />}
                        >
                          <Radio.Item value={it.value} className="hidden" />

                          <div className="aspect-video size-full overflow-clip rounded-lg shadow-xs ring ring-border">
                            <Preview theme={it.value} />
                          </div>
                          <Text weight="plus" className="flex items-center gap-2">
                            <it.icon className="size-3.5" /> {it.label}
                          </Text>
                        </Field.Item>
                      ))}
                    </div>

                    {/*<div className="flex flex-row flex-wrap gap-4">
                      {objectValues(theme.modes).map((it) => (
                        <Field.Item key={it}>
                          <Field.Label>
                            <Radio.Item value={it} className="hidden" />

                            <Frame.Root className="w-50">
                              <Frame.Panel className="h-30 overflow-clip bg-surface-1 p-0">
                                <Preview theme={it} />
                              </Frame.Panel>

                              <Frame.Footer className="items-center p-1">
                                {it}
                              </Frame.Footer>
                            </Frame.Root>
                          </Field.Label>
                        </Field.Item>
                      ))}
                    </div>*/}
                  </Fieldset.Root>
                </field.Root>
              )}
            </form.AppField>
          </Card.Panel>
        </Card.Root>

        <Card.Root>
          <form.Root>
            <Card.Panel>
              <form.AppField
                name="palette"
                listeners={{ onChange: (it) => ctx.setPalette(it.value) }}
              >
                {(field) => (
                  <field.Root>
                    <Fieldset.Root render={<field.RadioGroup />}>
                      <Fieldset.Legend size="lg">Palette</Fieldset.Legend>

                      <div className="grid grid-cols-4 gap-4">
                        {objectValues(theme.palettesOptions).map((it) => (
                          <Field.Item
                            key={it.value}
                            className="size-full flex-col"
                            render={<Field.Label />}
                          >
                            <Radio.Item value={it.value} className="hidden" />

                            <div className="aspect-video size-full overflow-clip rounded-lg shadow-xs ring ring-border">
                              <Preview palette={it.value} />
                            </div>
                            <Text weight="plus" className="flex items-center gap-2">
                              {it.label}
                            </Text>
                          </Field.Item>
                        ))}
                      </div>
                    </Fieldset.Root>
                  </field.Root>
                )}
              </form.AppField>
            </Card.Panel>
          </form.Root>
        </Card.Root>
      </form.AppForm>
    </div>
  );
}

function Preview(props: { theme?: theme.Mode; palette?: theme.Palette }) {
  const ctx = theme.use();

  const resolvedTheme = props.theme || ctx.resolved;
  const resolvedPalette = props.palette || ctx.palette;

  if (resolvedTheme === theme.modes.auto) {
    return (
      <ClientOnly>
        <div className="grid size-full grid-cols-2 overflow-clip bg-surface-1 p-0">
          <Preview theme="light" />
          <Preview theme="dark" />
        </div>
      </ClientOnly>
    );
  }

  return (
    <ClientOnly>
      <div
        data-palette={resolvedPalette}
        data-theme={resolvedTheme}
        className="relative size-full overflow-clip bg-surface-1"
      >
        <div className="absolute right-0 bottom-0 size-8/10 rounded-tl-md rounded-br-md border-surface-6 border-t border-l bg-surface-surface p-2 text-surface-11">
          Aa
        </div>
      </div>
    </ClientOnly>
  );
}

function Passkeys() {
  const passkeys = useSuspenseQuery(listPasskeysQueryOptions());

  return (
    <section className="flex max-w-160 flex-col gap-4">
      <header className="flex flex-col">
        <Heading size="xl" weight="plus" leading="sm">
          Passkeys
        </Heading>
        <Text>Passkeys are a secure way to sign in to your Strawberry account</Text>
      </header>

      <Card.Root className="gap-0 overflow-clip py-0">
        <Card.Header className="flex items-center justify-between py-3">
          <Card.Title variant="contrast" size="md">
            <Text font="mono">{passkeys.data.length}</Text>{" "}
            {passkeys.data.length > 1 ? "passkeys" : "passkey"}
          </Card.Title>

          <Card.Action>
            <Button
              variant="ghost"
              onClick={() => authClient.passkey.addPasskey()}
              className="font-medium"
            >
              New passkey
            </Button>
          </Card.Action>
        </Card.Header>

        <Separator />

        <Card.Panel className="overflow-clip px-0">
          <Item.Group>
            {passkeys.data.map((it) => (
              <Item.Root key={it.id} size="sm">
                <Item.Media variant="icon">
                  <FingerprintLockCircle className="size-4.5" />
                </Item.Media>

                <Item.Content>
                  <Item.Title>{it.name ?? "Passkey"}</Item.Title>
                  <Item.Description>mda</Item.Description>
                </Item.Content>

                <Item.Actions className="hidden group-hover/item:block">
                  <Button variant="ghost" square>
                    <Ellipsis />
                  </Button>
                </Item.Actions>
              </Item.Root>
            ))}
          </Item.Group>
        </Card.Panel>
        {/*<pre>{JSON.stringify(passkeys.data, null, 2)}</pre>*/}
      </Card.Root>
    </section>
  );
}
