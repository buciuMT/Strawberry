import { Button, Card, Heading, Text } from "@strawberry/ui";
import { Link } from "@tanstack/react-router";
import { authClient, type Session } from "~/modules/auth/client";

export function AuthStatus(props: { session: Session; onSignOut: () => void }) {
  const signOut = async () => {
    const res = await authClient.signOut({
      fetchOptions: { onSuccess: props.onSignOut },
    });
    console.debug({ res });
  };

  return (
    <Card.Root>
      <Card.Header>
        <Card.Title>Better-Auth Status</Card.Title>
        <Card.Description>
          {props.session ? "You are signed in" : "You are not signed in"}
        </Card.Description>
      </Card.Header>
      <Card.Panel className="space-y-4">
        {props.session ? (
          <div className="space-y-4">
            <div className="flex flex-col p-4">
              <Heading size="lg" weight="plus" variant="contrast">
                User Info
              </Heading>

              <Text>Email: {props.session.user.email}</Text>
              <Text>Name: {props.session.user.name}</Text>
              <Text>ID: {props.session.user.id}</Text>
            </div>

            <Button onClick={() => signOut()} variant="outline" className="w-full">
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <Button render={<Link to="/sign-in" />}>Sign in</Button>
            <Button render={<Link to="/sign-up" />}>Sign up</Button>
          </div>
        )}
      </Card.Panel>
    </Card.Root>
  );
}
