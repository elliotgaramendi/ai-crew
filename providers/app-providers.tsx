"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export function AppProviders({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      enableSystem
      storageKey="ai-crew-theme"
    >
      {children}
    </ThemeProvider>
  );
}
