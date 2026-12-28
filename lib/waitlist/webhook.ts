import type { WaitlistAdapter, WaitlistEntry } from "./types";

/** POSTs each signup as JSON to a webhook (Zapier, Make, n8n, Slack workflow, your own API...). */
export function createWebhookAdapter(url: string): WaitlistAdapter {
  return {
    name: "webhook",
    async save(entry: WaitlistEntry) {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`Waitlist webhook responded with HTTP ${res.status}`);
      }
    },
  };
}
