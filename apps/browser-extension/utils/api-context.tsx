import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createStrawberryClient } from "@strawberry/api-sdk";
import { sessionToken } from "./storage";

// TODO: Use environment variable
const API_BASE_URL = "http://localhost:8080";

type StrawberryClient = ReturnType<typeof createStrawberryClient>;

const ApiContext = createContext<StrawberryClient | null>(null);

export function ApiProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Initial read
    sessionToken.getValue().then(setToken);

    // Watch for changes
    const unwatch = sessionToken.watch((newToken) => {
      setToken(newToken);
    });

    return () => unwatch();
  }, []);

  const client = useMemo(() => {
    return createStrawberryClient({
      baseUrl: API_BASE_URL,
      auth: token || undefined,
    });
  }, [token]);

  return <ApiContext.Provider value={client}>{children}</ApiContext.Provider>;
}

export function useApi() {
  const context = useContext(ApiContext);
  if (!context) {
    throw new Error("useApi must be used within an ApiProvider");
  }
  return context;
}
