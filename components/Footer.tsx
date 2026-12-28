import { siteConfig, type Dictionary } from "@/content/translations";
import { LogoMark } from "./icons";
import { Container } from "./ui";

export function Footer({ t }: { t: Dictionary["footer"] }) {
  const year = new Date().getFullYear();
  const link = "underline-offset-4 hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <footer className="border-t border-border py-10 text-sm text-muted">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-bold text-text">
            <LogoMark className="size-5 text-accent-text" />
            <span dir="ltr">handy AI</span>
          </p>
          <p className="mt-2 max-w-xs">{t.tagline}</p>
        </div>

        <ul className="space-y-2">
          <li>
            {t.contactLabel}:{" "}
            {siteConfig.contactEmail ? (
              <a href={`mailto:${siteConfig.contactEmail}`} className={link} dir="ltr">
                {siteConfig.contactEmail}
              </a>
            ) : (
              <span>{t.contactPlaceholder}</span>
            )}
          </li>
          <li>
            {siteConfig.privacyPolicyUrl ? (
              <a href={siteConfig.privacyPolicyUrl} className={link}>
                {t.privacy}
              </a>
            ) : (
              <span>{t.privacyPlaceholder}</span>
            )}
          </li>
          <li>
            © {year} handy AI. {t.rights}
          </li>
        </ul>
      </Container>
    </footer>
  );
}
