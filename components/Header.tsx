import Link from "next/link";
import type { Dictionary, Locale } from "@/content/translations";
import { GlobeIcon, LogoMark } from "./icons";
import { Container } from "./ui";

export function Header({ t, locale }: { t: Dictionary["nav"]; locale: Locale }) {
  const other: Locale = locale === "he" ? "en" : "he";
  const links = [
    { href: "#how-it-works", label: t.howItWorks },
    { href: "#benefits", label: t.benefits },
    { href: "#pricing", label: t.pricing },
    { href: "#faq", label: t.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4">
        <a href="#top" aria-label={t.homeLabel} className="flex items-center gap-2 rounded-md font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          <span className="grid size-9 place-items-center rounded-xl bg-accent text-accent-fg">
            <LogoMark className="size-5" />
          </span>
          <span className="text-lg tracking-tight whitespace-nowrap" dir="ltr">
            handy <span className="text-accent-text">AI</span>
          </span>
        </a>

        <nav aria-label={t.primaryLabel} className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-muted">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href={`/${other}`}
            hrefLang={other}
            lang={other}
            aria-label={t.switchLanguageLabel}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-sm whitespace-nowrap sm:px-3 font-medium text-muted transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <GlobeIcon className="hidden size-4 sm:block" />
            {t.switchLanguage}
          </Link>
          <a
            href="#waitlist"
            className="inline-flex min-h-10 items-center rounded-full bg-accent px-3.5 text-sm whitespace-nowrap sm:px-4 font-semibold text-accent-fg transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t.cta}
          </a>
        </div>
      </Container>
    </header>
  );
}
