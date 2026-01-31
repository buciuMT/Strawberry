import { formkit } from "@strawberry/form-kit";
import { Button, Card, Field, Heading, Separator, Text } from "@strawberry/ui";

import { formOptions, revalidateLogic } from "@tanstack/react-form";
import { createFileRoute, Link } from "@tanstack/react-router";
import * as v from "valibot";

import { LastUsedBadge } from "~/components/modules/auth/last-used-badge";
import { authClient } from "~/modules/auth/client";

import { email, password } from "~/modules/auth/schema";

import FingerprintCircle from "~icons/iconoir/fingerprint-circle";
import GithubLogo from "~icons/iconoir/github-circle";

export const Route = createFileRoute("/(auth)/sign-in")({
  component: RouteComponent,
});

const Schema = v.object({
  email,
  password,
});
type DefaultValues = v.InferInput<typeof Schema>;
const defaultValues = formkit.createDefaultValues<DefaultValues>({
  email: "",
  password: "",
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
        const res = await authClient.signIn.email(ctx.value);
        if (!res.error) {
          return;
        }
        return { fields: { email: res.error } };
      },
    },
    onSubmit: () => navigate({ to: "/" }),
  });

  return (
    <form.AppForm>
      <Card.Root className="w-[clamp(16rem,100%,26rem)]">
        <Card.Header className="gap-4">
          <div className="mx-auto aspect-square size-12 rounded-md border border-accent-8 bg-accent-a4 shadow-sm" />

          <Heading
            size="2xl"
            weight="plus"
            className="text-center"
            render={<Card.Title />}
          >
            Welcome back!
          </Heading>

          <Button
            onClick={() => authClient.signIn.social({ provider: "github" })}
          >
            <GithubLogo />
            Sign in with Github
            <LastUsedBadge method="github" />
          </Button>

          <Button
            onClick={() =>
              authClient.signIn.passkey({
                fetchOptions: { onSuccess: () => navigate({ to: "/" }) },
              })
            }
          >
            <FingerprintCircle />
            Sign in with Passkey
            <LastUsedBadge method="passkey" />
          </Button>
        </Card.Header>

        <Field.Separator className="[:is(&>span)]:bg-card">OR</Field.Separator>

        <form.Root>
          <Card.Panel>
            <Field.Group className="gap-4">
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
                    <div className="flex items-baseline justify-between">
                      <Field.Label required>Password</Field.Label>
                      <Button
                        size="xs"
                        variant="ghost"
                        render={<Link to="/forgot-password" />}
                      >
                        Forgot password?
                      </Button>
                    </div>

                    <field.Input
                      type="password"
                      autoComplete="off"
                      className="font-mono"
                    />
                  </field.Root>
                )}
              </form.AppField>

              <form.Submit
                variant="normal"
                className="mt-4 w-full"
                data-testid="sign-in-submit"
              >
                Sign in
                <LastUsedBadge method="email" />
              </form.Submit>
            </Field.Group>
          </Card.Panel>

          <Separator />

          <Card.Footer className="flex-col gap-2">
            <Text size="sm" className="space-x-2">
              <span>New to Strawberry?</span>
              <Button size="xs" render={<Link to="/sign-up" />}>
                Sign up
              </Button>
            </Text>
          </Card.Footer>
        </form.Root>
      </Card.Root>
    </form.AppForm>
  );
}
