import Link from "next/link";
import { getDictionary } from "@/content/translations";
import { heebo } from "./fonts";

/** 404 for any URL outside /he and /en. Bilingual since we don't know the visitor's language. */
export default function NotFound() {
  const he = getDictionary("he").notFound;
  const en = getDictionary("en").notFound;

  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="grid min-h-dvh place-items-center p-6 font-sans">
        <main className="text-center">
          <p className="text-6xl font-extrabold text-accent-text">404</p>
          <h1 className="mt-4 text-2xl font-bold">{he.title}</h1>
          <p className="mt-1 text-muted" lang="en" dir="ltr">
            {en.title}
          </p>
          <div className="mt-6 flex justify-center gap-4 font-semibold text-accent-text">
            <Link href="/he" className="underline underline-offset-4">
              {he.back}
            </Link>
            <Link href="/en" lang="en" className="underline underline-offset-4">
              {en.back}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
