import { createContext, useContext, useEffect, useState } from "react";
import { createStrawberryClient } from "@strawberry/api-sdk";
import { createApiClient } from "./api-client";
import { sessionToken } from "./storage";

type StrawberryClient = ReturnType<typeof createStrawberryClient>;

const ApiContext = createContext<StrawberryClient | null>(null);

export function ApiProvider({ children }: { children: React.ReactNode }) {
  const [client, setClient] = useState<StrawberryClient | null>(null);

  useEffect(() => {
    const initClient = async () => {
      try {
        const newClient = await createApiClient();
        setClient(newClient);
      } catch (err) {
        // console.error("Failed to create API client:", err);
        setClient(null);
      }
    };

    initClient();

    const unwatch = sessionToken.watch(() => {
      initClient();
    });

    return () => unwatch();
  }, []);

  return <ApiContext.Provider value={client}>{children}</ApiContext.Provider>;
}

export function useApi() {
  const context = useContext(ApiContext);
  if (!context) {
    throw new Error("useApi must be used within an ApiProvider");
  }
  return context;
}
