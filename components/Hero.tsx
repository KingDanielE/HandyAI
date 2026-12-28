import type { Dictionary } from "@/content/translations";
import { ArrowIcon } from "./icons";
import { buttonPrimary, buttonSecondary, Container } from "./ui";
import { WhatsAppMock } from "./WhatsAppMock";

export function Hero({ t, chat }: { t: Dictionary["hero"]; chat: Dictionary["chat"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-gradient-to-b from-accent-soft/70 to-transparent" />
      <Container className="grid items-center gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24 lg:pb-24">
        <div>
          <p className="inline-flex rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium text-accent-text">
            {t.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-5 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]">
            {t.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted">{t.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#waitlist" className={buttonPrimary}>
              {t.primaryCta}
              <ArrowIcon className="size-5 rtl:-scale-x-100" />
            </a>
            <a href="#how-it-works" className={buttonSecondary}>
              {t.secondaryCta}
            </a>
          </div>

          <p className="mt-6 text-sm font-medium text-muted">{t.pricePill}</p>
        </div>

        <WhatsAppMock t={chat} />
      </Container>
    </section>
  );
}
