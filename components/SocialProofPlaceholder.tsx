import type { Dictionary } from "@/content/translations";
import { QuoteIcon } from "./icons";
import { Container } from "./ui";

/**
 * PLACEHOLDER for future testimonials / customer logos.
 * Replace with real, permissioned quotes, or hide via `siteConfig.showSocialProofPlaceholder`.
 */
export function SocialProofPlaceholder({ t }: { t: Dictionary["socialProof"] }) {
  return (
    <section aria-labelledby="social-title" className="pb-20 sm:pb-24">
      <Container>
        <div className="rounded-2xl border-2 border-dashed border-border p-8 text-center sm:p-10">
          <span className="inline-flex rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold tracking-wide text-muted uppercase">
            {t.badge}
          </span>
          <QuoteIcon className="mx-auto mt-4 size-8 text-muted" />
          <h2 id="social-title" className="mt-3 text-xl font-semibold">
            {t.title}
          </h2>
          <p className="mt-2 text-muted">{t.body}</p>
        </div>
      </Container>
    </section>
  );
}
