import { formkit } from "@strawberry/form-kit";
import { Button, Card, Field, Heading, Separator, Text } from "@strawberry/ui";

import { formOptions, revalidateLogic } from "@tanstack/react-form";
import { createFileRoute, Link } from "@tanstack/react-router";
import * as v from "valibot";

import { field } from "~/lib/field";

import { authClient } from "~/modules/auth/client";
import { email, password } from "~/modules/auth/schema";

import GithubLogo from "~icons/iconoir/github-circle";

export const Route = createFileRoute("/(auth)/sign-up")({
  component: RouteComponent,
});

const Schema = v.object({
  email,
  password,
  name: field,
});
type DefaultValues = v.InferInput<typeof Schema>;
const defaultValues = formkit.createDefaultValues<DefaultValues>({
  email: "",
  password: "",
  name: "",
});

const opts = formOptions({
  defaultValues: defaultValues(),
  validationLogic: revalidateLogic(),
  validators: { onDynamic: Schema },
});

function RouteComponent() {
  const navigate = Route.useNavigate();

  const form = formkit.use({
    ...opts,
    validators: {
      ...opts.validators,
      onSubmitAsync: async (ctx) => {
        const res = await authClient.signUp.email(ctx.value);
        if (!res.error) {
          return;
        }
        return { fields: { name: res.error } };
      },
    },
    onSubmit: () => navigate({ to: "/" }),
  });

  return (
    <form.AppForm>
      <Card.Root className="w-[clamp(16rem,100%,26rem)] py-8">
        <Card.Header className="gap-4">
          <div className="mx-auto aspect-square size-12 rounded-md border border-accent-8 bg-accent-a4 shadow-sm" />

          <Heading
            size="2xl"
            weight="plus"
            className="text-center"
            render={<Card.Title />}
          >
            Welcome to Project!
          </Heading>

          <Button onClick={() => authClient.signIn.social({ provider: "github" })}>
            <GithubLogo />
            Sign up with Github
          </Button>
        </Card.Header>

        <Field.Separator className="[:is(&>span)]:bg-card">OR</Field.Separator>

        <form.Root>
          <Card.Panel>
            <Field.Group className="gap-4">
              <form.AppField name="name">
                {(field) => (
                  <field.Root>
                    <Field.Label required>Preffered name</Field.Label>
                    <field.Input type="text" />
                  </field.Root>
                )}
              </form.AppField>
              <form.AppField name="email">
                {(field) => (
                  <field.Root>
                    <Field.Label required>Email</Field.Label>
                    <field.Input type="email" autoComplete="email webauthn" />
                  </field.Root>
                )}
              </form.AppField>
              <form.AppField name="password">
                {(field) => (
                  <field.Root>
                    <Field.Label required>Password</Field.Label>
                    <field.Input
                      type="password"
                      autoComplete="off"
                      className="font-mono"
                    />
                  </field.Root>
                )}
              </form.AppField>

              <form.Submit variant="normal" className="mt-4 w-full">
                Sign Up
              </form.Submit>
            </Field.Group>
          </Card.Panel>

          <Separator />

          <Card.Footer className="flex-col gap-2">
            <Text size="sm" className="space-x-2">
              <span>Already have an account?</span>
              <Button size="xs" render={<Link to="/sign-in" />}>
                Sign in
              </Button>
            </Text>
          </Card.Footer>
        </form.Root>
      </Card.Root>
    </form.AppForm>
  );
}
