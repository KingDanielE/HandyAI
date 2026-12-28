import { consoleAdapter } from "./console";
import type { WaitlistAdapter } from "./types";
import { createWebhookAdapter } from "./webhook";

export type { WaitlistAdapter, WaitlistEntry } from "./types";

let warned = false;

/** Chooses where signups are stored. Swap or extend this to use a different backend. */
export function getWaitlistAdapter(): WaitlistAdapter {
  const url = process.env.WAITLIST_WEBHOOK_URL?.trim();
  if (url) return createWebhookAdapter(url);

  if (process.env.NODE_ENV === "production" && !warned) {
    warned = true;
    console.warn(
      "[waitlist] WAITLIST_WEBHOOK_URL is not set in production. Signups are only written to the server log.",
    );
  }
  return consoleAdapter;
}
