# handy AI: landing page

Waitlist landing page for **handy AI**, the AI maintenance coordinator for property managers in Israel.

- Hebrew first (RTL) at `/he`, English (LTR) at `/en`; `/` redirects to `/he`.
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4. No UI libraries.
- Every page is pre-rendered as static HTML. The only server code is the waitlist endpoint `POST /api/waitlist`.
- Light/dark mode follows the visitor's system setting.

## About the full product

handy AI is an AI maintenance coordinator for property managers in Israel. It works over WhatsApp, so tenants and contractors have nothing to install.

**What it does**

1. **Report:** a tenant describes the problem in a WhatsApp message, with photos if needed. The AI asks follow-up questions and turns the conversation into a clear ticket.
2. **Approve:** the property manager gets a summary and approves or rejects it with one tap.
3. **Find a contractor:** handy AI contacts suitable contractors and collects prices and availability.
4. **Schedule:** it agrees on a time with the tenant and the contractor, sends reminders and handles changes.
5. **Finish:** the tenant confirms the repair, and the manager gets the details to pay the contractor directly.

It works in Hebrew and English, flags emergencies to the manager right away, and includes a web dashboard for tickets, properties, tenants and contractors.

**How it's built**

- **Backend:** Python, Flask and PostgreSQL, with background workers for messages and reminders.
- **AI:** Claude, through the Anthropic API. The AI understands messages and drafts replies; regular code checks its output and decides what happens next.
- **Messaging:** WhatsApp Cloud API.
- **Quality:** an automated test suite covers the main flows, from the first report to payment.

This repository contains only the landing page. The product's code is in a private repository.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (what Vercel runs)
npm run start      # serve the production build locally
```

## Editing the copy

**All text is in [`content/translations.ts`](content/translations.ts).** You don't need to edit any component to change wording.

- `he` holds the Hebrew text and `en` the English text, with the same keys in both.
- The English object is type-checked against the Hebrew one. If you add or rename a key in one language, `npm run build` fails until the other language has it too.
- Lists such as how-it-works steps, benefits, pricing features and FAQ items are arrays. Add or remove items freely; the page adapts. (Benefits and steps each have one icon per position; extra items reuse a default icon.)
- `siteConfig` at the top of the file holds:
  - `contactEmail`: shown in the footer. **Empty = a visible `[TODO]` placeholder.**
  - `privacyPolicyUrl`: footer link. **Empty = a visible `[TODO]` placeholder.**
  - `showSocialProofPlaceholder`: the dashed "testimonials go here" box. Set to `false` to hide it until you have real, permissioned quotes.
- Dropdown options for the form (unit ranges, roles) are defined once as `unitRanges` / `roles`, and their labels live in each language's `waitlist.unitOptions` / `waitlist.roleOptions`.
- Colours are CSS variables at the top of [`app/globals.css`](app/globals.css), with one block for light mode and one for dark.

## Waitlist storage (`WAITLIST_WEBHOOK_URL`)

Each signup is validated in the browser and again on the server ([`lib/validation.ts`](lib/validation.ts) is shared by both). It is then passed to a storage **adapter**:

| `WAITLIST_WEBHOOK_URL` | What happens |
| --- | --- |
| set | The signup is `POST`ed as JSON to that URL ([`lib/waitlist/webhook.ts`](lib/waitlist/webhook.ts)). A non-2xx response shows the visitor an error. |
| not set | The signup is printed to the server log ([`lib/waitlist/console.ts`](lib/waitlist/console.ts)). Fine for dev; in production you'll see a warning in the logs. |

Payload sent to the webhook:

```json
{
  "name": "Dana Cohen",
  "phone": "0501234567",
  "email": "dana@company.co.il",
  "company": "Cohen Properties",
  "units": "11-50",
  "role": "manager",
  "locale": "he",
  "submittedAt": "2026-10-15T09:58:04.859Z",
  "source": "landing-page"
}
```

`units` is one of `1-10`, `11-50`, `51-200` or `200+`. `role` is one of `manager`, `company_owner`, `landlord` or `other`. `company` may be empty.

**Easy webhook options:** a Zapier/Make "Catch Hook" that appends a row to Google Sheets or posts to Slack, an n8n webhook node, or a Google Apps Script web app.

To set it locally:

```bash
cp .env.example .env.local
# then edit .env.local and paste your webhook URL
```

**Swapping the backend:** implement the `WaitlistAdapter` interface ([`lib/waitlist/types.ts`](lib/waitlist/types.ts)), which has one `save(entry)` method, and return it from `getWaitlistAdapter()` in [`lib/waitlist/index.ts`](lib/waitlist/index.ts). Nothing else needs to change.

### Spam protection
- **Honeypot:** a hidden `website` field. Bots that fill it get a fake "success" and nothing is stored.
- **Rate limit:** 5 submissions per IP per 10 minutes ([`lib/rate-limit.ts`](lib/rate-limit.ts)). It runs in memory, so on Vercel it's per server instance and resets on cold starts. That's fine as a basic brake. For a strict limit, back it with Upstash Redis / Vercel KV; the function signature stays the same.

## Deploying to Vercel

1. **Push the project to GitHub.**
   ```bash
   git init
   git add .
   git commit -m "handy AI landing page"
   git branch -M main
   git remote add origin https://github.com/<you>/handy-ai-landing.git
   git push -u origin main
   ```
2. **Import it in Vercel.** Go to [vercel.com/new](https://vercel.com/new), choose **Import Git Repository** and pick the repo. Vercel detects Next.js automatically, so leave the build settings at their defaults.
3. **Set environment variables** (in the import screen under *Environment Variables*, or later in *Project → Settings → Environment Variables*):
   - `WAITLIST_WEBHOOK_URL`: your webhook URL. Add it to **Production** (and Preview if you want to test signups there).
   - `NEXT_PUBLIC_SITE_URL`: your final URL, e.g. `https://www.handy-ai.co.il`. Optional until you add a custom domain.
4. **Deploy.** Every later `git push` to `main` redeploys automatically, and other branches get preview URLs.
5. **Custom domain (optional):** *Project → Settings → Domains*. Then update `NEXT_PUBLIC_SITE_URL` and redeploy so canonical links, the OG image URL and the sitemap use it.
6. **Check it:** submit a test signup on the live site and confirm it reaches your webhook. If it doesn't, look under *Project → Logs* for `[waitlist]` lines.

> Changing an environment variable doesn't affect existing deployments. Redeploy (*Deployments → ⋯ → Redeploy*) after changing one.

## SEO

- Per-language `<title>`, description, canonical URL and `hreflang` alternates (`he`, `en`, `x-default`): see `generateMetadata` in [`app/[locale]/layout.tsx`](app/[locale]/layout.tsx).
- Open Graph image generated per language at build time: [`app/[locale]/opengraph-image.tsx`](app/[locale]/opengraph-image.tsx). The text comes from `meta.ogTitle` / `ogSubtitle` / `ogPrice` in the translations file.
- `/sitemap.xml` and `/robots.txt` are generated from [`app/sitemap.ts`](app/sitemap.ts) and [`app/robots.ts`](app/robots.ts).
- The favicon is [`app/icon.svg`](app/icon.svg).

## Project structure

```
app/
  [locale]/layout.tsx           <html lang dir>, metadata per language
  [locale]/page.tsx             assembles the sections
  [locale]/opengraph-image.tsx  OG image (static, per language)
  api/waitlist/route.ts         validation → honeypot → rate limit → adapter
  sitemap.ts, robots.ts, icon.svg, not-found.tsx, globals.css
components/                     one file per section; only WaitlistForm is a client component
content/translations.ts         ALL copy + site config
lib/validation.ts               shared client/server validation
lib/rate-limit.ts               in-memory rate limiter
lib/waitlist/                   storage adapters (webhook, console)
```
