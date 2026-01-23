import { createContext, useContext, useEffect, useState } from "react";
import { createStrawberryClient } from "@strawberry/api-sdk";
import { createApiClient } from "./api-client";
import { sessionToken } from "./storage";

type StrawberryClient = ReturnType<typeof createStrawberryClient>;

const ApiContext = createContext<StrawberryClient | null | undefined>(
  undefined,
);

export function ApiProvider({ children }: { children: React.ReactNode }) {
  const [client, setClient] = useState<StrawberryClient | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initClient = async () => {
      try {
        const newClient = await createApiClient();
        setClient(newClient);
      } catch (err) {
        // console.error("Failed to create API client:", err);
        setClient(null);
      } finally {
        setIsInitialized(true);
      }
    };

    initClient();

    const unwatch = sessionToken.watch(() => {
      setIsInitialized(false);
      initClient();
    });

    return () => unwatch();
  }, []);

  if (!isInitialized) {
    return null;
  }

  return <ApiContext.Provider value={client}>{children}</ApiContext.Provider>;
}

export function useApi() {
  const context = useContext(ApiContext);
  if (context === undefined) {
    throw new Error("useApi must be used within an ApiProvider");
  }
  return context;
}
