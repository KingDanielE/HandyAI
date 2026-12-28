import type { ReactNode } from "react";
import "./globals.css";

/**
 * Pass-through root layout. The real <html>/<body> live in app/[locale]/layout.tsx
 * so each language gets the right `lang` and `dir` in the static HTML.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
