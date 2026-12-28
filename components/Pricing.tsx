import type { Dictionary } from "@/content/translations";
import { ArrowIcon, CheckIcon } from "./icons";
import { buttonPrimary, Container, SectionHeading } from "./ui";

export function Pricing({ t }: { t: Dictionary["pricing"] }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="border-y border-border bg-surface py-20 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <SectionHeading id="pricing-title" title={t.title} subtitle={t.subtitle} />

        <div className="rounded-3xl border border-border bg-bg p-7 sm:p-9">
          <p className="text-sm font-semibold text-accent-text">{t.planName}</p>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold tracking-tight">{t.price}</span>
            <span className="text-lg text-muted">{t.unit}</span>
          </p>

          <ul className="mt-7 space-y-3">
            {t.features.map((f) => (
              <li key={f} className="flex gap-3">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-accent-text" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <p className="mt-7 rounded-xl bg-surface-2 p-4 text-sm leading-relaxed text-muted">{t.note}</p>

          <a href="#waitlist" className={`${buttonPrimary} mt-7 w-full`}>
            {t.cta}
            <ArrowIcon className="size-5 rtl:-scale-x-100" />
          </a>
        </div>
      </Container>
    </section>
  );
}
