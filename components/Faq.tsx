import type { Dictionary } from "@/content/translations";
import { ChevronDownIcon } from "./icons";
import { Container, SectionHeading } from "./ui";

/** Native <details>/<summary>: keyboard accessible and works without JavaScript. */
export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 sm:py-24">
      <Container className="max-w-3xl">
        <SectionHeading id="faq-title" title={t.title} />
        <div className="mt-10 divide-y divide-border border-y border-border">
          {t.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-start text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                <h3>{item.q}</h3>
                <ChevronDownIcon className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
