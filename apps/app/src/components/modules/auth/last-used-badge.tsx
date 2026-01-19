import { Badge } from "@strawberry/ui";
import { ClientOnly } from "@tanstack/react-router";

import { authClient } from "~/modules/auth/client";

export namespace LastUsedBadge {
  export interface Props extends Badge.Props {
    method: string;
  }
}
export function LastUsedBadge(props: LastUsedBadge.Props) {
  return (
    <ClientOnly>
      <Inner {...props} />
    </ClientOnly>
  );
}

function Inner({ method, ...props }: LastUsedBadge.Props) {
  const lastMethod = authClient.getLastUsedLoginMethod();

  if (lastMethod !== method) {
    return null;
  }

  return (
    <Badge
      className="-top-2 -right-4 absolute border border-accent-6 bg-accent-3"
      {...props}
    >
      Last used
    </Badge>
  );
}
