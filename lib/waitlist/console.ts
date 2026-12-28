import type { WaitlistAdapter } from "./types";

/** Fallback used when WAITLIST_WEBHOOK_URL is not set: prints signups to the server log. */
export const consoleAdapter: WaitlistAdapter = {
  name: "console",
  async save(entry) {
    console.info("[waitlist] New signup (WAITLIST_WEBHOOK_URL not set, logging only):", JSON.stringify(entry));
  },
};
