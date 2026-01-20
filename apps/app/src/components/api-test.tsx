import { Button, Card } from "@strawberry/ui";
import React from "react";
import { createAuthedServerFn } from "~/lib/auth-fn";
import type { Session } from "~/modules/auth/client";

const testApi = createAuthedServerFn.handler(async (opts) => {
  const res = await opts.context.sdk.v1.foo.authnBar();
  console.log(JSON.stringify(res, null, 2));
  if (res.error) {
    console.error(JSON.stringify(res.error, null, 2));
    throw new Error(res.error);
  }

  return res.data;
});

export function GoAPITest(props: { session: Session }) {
  const [apiResponse, setApiResponse] = React.useState<string>("");
  const [apiLoading, setApiLoading] = React.useState(false);

  const testGoAPI = async () => {
    setApiLoading(true);
    setApiResponse("");

    const response = await testApi();

    if (response) {
      setApiResponse(`✅ Go API Success: ${JSON.stringify(response, null, 2)}`);
    } else {
      setApiResponse(`❌ Go API Error: ${JSON.stringify("MDA", null, 2)}`);
    }

    setApiLoading(false);
  };

  return (
    <Card.Root>
      <Card.Header>
        <Card.Title>Go API Auth</Card.Title>
        <Card.Description>
          Test authentication against a Go API server
        </Card.Description>
      </Card.Header>
      <Card.Panel className="space-y-4">
        <Button
          onClick={testGoAPI}
          disabled={!props.session || apiLoading}
          className="w-full"
        >
          {apiLoading ? "Testing..." : "Test Go API"}
        </Button>

        {!props.session && (
          <p className="text-sm">Sign in to test the Go API</p>
        )}

        {apiResponse && (
          <div className="rounded-lg p-4">
            <h3 className="mb-2 font-semibold">API Response</h3>
            <pre className="whitespace-pre-wrap text-xs">{apiResponse}</pre>
          </div>
        )}
      </Card.Panel>
    </Card.Root>
  );
}
