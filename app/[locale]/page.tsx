import { notFound } from "next/navigation";
import { Benefits } from "@/components/Benefits";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { SocialProofPlaceholder } from "@/components/SocialProofPlaceholder";
import { Waitlist } from "@/components/Waitlist";
import { getDictionary, isLocale, siteConfig } from "@/content/translations";

export default async function LandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-accent px-4 py-2 font-semibold text-accent-fg focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t.nav.skipToContent}
      </a>
      <div id="top" />
      <Header t={t.nav} locale={locale} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero t={t.hero} chat={t.chat} />
        <HowItWorks t={t.howItWorks} />
        <Benefits t={t.benefits} />
        {siteConfig.showSocialProofPlaceholder && <SocialProofPlaceholder t={t.socialProof} />}
        <Pricing t={t.pricing} />
        <Faq t={t.faq} />
        <Waitlist t={t.waitlist} locale={locale} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
