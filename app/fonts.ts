import { Heebo } from "next/font/google";

/** Heebo: clean, highly legible Hebrew + Latin. Self-hosted at build time by next/font. */
export const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-heebo",
});
