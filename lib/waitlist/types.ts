import type { Locale } from "@/content/translations";
import type { WaitlistData } from "@/lib/validation";

export type WaitlistEntry = WaitlistData & {
  locale: Locale;
  submittedAt: string; // ISO timestamp
  source: "landing-page";
};

/**
 * Anything that can store a waitlist signup.
 * To add a new backend (database, CRM, Google Sheets...), implement this
 * interface and return it from `getWaitlistAdapter()` in ./index.ts.
 */
export interface WaitlistAdapter {
  readonly name: string;
  save(entry: WaitlistEntry): Promise<void>;
}
