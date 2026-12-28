import type { Dictionary, Locale } from "@/content/translations";
import { Container, SectionHeading } from "./ui";
import { WaitlistForm } from "./WaitlistForm";

export function Waitlist({ t, locale }: { t: Dictionary["waitlist"]; locale: Locale }) {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="border-t border-border bg-accent-soft/50 py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <SectionHeading id="waitlist-title" title={t.title} subtitle={t.subtitle} />
        <WaitlistForm t={t} locale={locale} />
      </Container>
    </section>
  );
}
