import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getDictionary, isLocale, localeDir, locales, ogLocale } from "@/content/translations";
import { getSiteUrl } from "@/lib/site";
import { heebo } from "../fonts";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1312" },
  ],
};

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale).meta;

  return {
    metadataBase: getSiteUrl(),
    title: t.title,
    description: t.description,
    applicationName: "handy AI",
    alternates: {
      canonical: `/${locale}`,
      languages: { he: "/he", en: "/en", "x-default": "/he" },
    },
    openGraph: {
      type: "website",
      siteName: "handy AI",
      title: t.title,
      description: t.description,
      url: `/${locale}`,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
    },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} dir={localeDir[locale]} className={heebo.variable}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
