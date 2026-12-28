import type { Dictionary } from "@/content/translations";
import { ArrowIcon, ClipboardCheckIcon, MessageIcon, SparkSearchIcon, WalletIcon } from "./icons";
import { Container, SectionHeading } from "./ui";

const stepIcons = [MessageIcon, SparkSearchIcon, ClipboardCheckIcon, WalletIcon];

export function HowItWorks({ t }: { t: Dictionary["howItWorks"] }) {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="border-t border-border bg-surface py-20 sm:py-24">
      <Container>
        <SectionHeading id="how-title" title={t.title} subtitle={t.subtitle} />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, i) => {
            const Icon = stepIcons[i] ?? MessageIcon;
            const last = i === t.steps.length - 1;
            return (
              <li key={step.title} className="relative rounded-2xl border border-border bg-bg p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent-text">
                    <Icon />
                  </span>
                  <span className="text-sm font-semibold text-muted" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
                {!last && (
                  <ArrowIcon
                    className="absolute top-1/2 -end-4 z-10 hidden size-5 -translate-y-1/2 text-accent-text lg:block rtl:-scale-x-100"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
