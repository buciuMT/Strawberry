import { createClient } from "./gen/client";
import type { Config } from "./gen/client/types.gen";
import { StrawberryClient } from "./gen/sdk.gen";

export function createStrawberryClient(config?: Config) {
  const cfg = config?.fetch
    ? config
    : {
        ...config,
        // @ts-expect-error
        fetch: (req) => {
          req.timeout = false;
          return fetch(req);
        },
      };

  const client = createClient(cfg);
  return new StrawberryClient({ client });
}
