import { Text, Toast } from "@strawberry/ui";
import type { QueryClient } from "@tanstack/react-query";

import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import type React from "react";

import { Devtools } from "~/components/devtools";
import { ThemeProvider } from "~/modules/themes";

import styles from "~/styles.css?url";

export const Route = createRootRouteWithContext<{ query: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Strawberry | App" },
      { lang: "en" },
    ],
    links: [{ rel: "stylesheet", href: styles }],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <ThemeProvider>
      <RootDocument>
        <Outlet />
      </RootDocument>
    </ThemeProvider>
  );
}

function RootDocument({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // biome-ignore lint/a11y/useHtmlLang: lang is defined in head meta
    <html suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="grid min-h-svh max-w-dvw grid-rows-[1fr_auto]">
        <Toast.Provider>
          <Toast.AnchoredProvider>
            {children}

            <footer className="mx-auto">
              <Text render={<small />} size="xs">
                © {new Date().getFullYear()} Strawberry app. All rights reserved.
              </Text>
            </footer>
          </Toast.AnchoredProvider>
        </Toast.Provider>

        <Scripts />
        <Devtools />
      </body>
    </html>
  );
}
