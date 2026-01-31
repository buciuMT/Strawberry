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
import { getHTMLTheme, ThemeProvider, useHTMLTheme } from "~/modules/themes";
import { detectorScript } from "~/modules/themes/store";

import styles from "~/styles.css?url";

export const Route = createRootRouteWithContext<{ query: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Strawberry | App" },
      { lang: "en" },
    ],
    links: [
      { rel: "stylesheet", href: styles },

      {
        rel: "icon",
        type: "image/svg+xml",
        // sizes: '32x32',
        href: "/favicon.svg",
      },
    ],
    scripts: [{ children: detectorScript }],
  }),

  loader: () => ({
    year: new Date().getFullYear(),
  }),
  shellComponent: ({ children }) => (
    <ThemeProvider>
      <RootDocument>{children}</RootDocument>
    </ThemeProvider>
  ),
});

function RootDocument({ children }: Readonly<{ children: React.ReactNode }>) {
  const data = Route.useLoaderData();
  const theme = useHTMLTheme();

  return (
    <html lang="en" {...theme} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="grid min-h-svh max-w-dvw grid-rows-[1fr_auto]">
        <Toast.Provider>
          <Toast.AnchoredProvider>
            {children}

            <footer className="mx-auto">
              <Text render={<small />} size="xs">
                © {data.year} Strawberry app. All rights reserved.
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
