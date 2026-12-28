import type { Dictionary } from "@/content/translations";
import { ClockIcon, EyeIcon, PhoneQuietIcon, ShieldCheckIcon } from "./icons";
import { Container, SectionHeading } from "./ui";

const benefitIcons = [PhoneQuietIcon, ClockIcon, EyeIcon, ShieldCheckIcon];

export function Benefits({ t }: { t: Dictionary["benefits"] }) {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="py-20 sm:py-24">
      <Container>
        <SectionHeading id="benefits-title" title={t.title} subtitle={t.subtitle} />
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {t.items.map((item, i) => {
            const Icon = benefitIcons[i] ?? ShieldCheckIcon;
            return (
              <li key={item.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-surface text-accent-text">
                  <Icon />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
