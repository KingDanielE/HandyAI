/**
 * The public site URL, used for canonical links, Open Graph and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL once you have a custom domain; on Vercel it falls
 * back to the project's production domain automatically.
 */
export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return new URL(explicit);

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return new URL(`https://${vercel}`);

  return new URL("http://localhost:3000");
}
