# Sthefano Carvalho

Personal developer website: Next.js App Router, strict TypeScript, Sanity Studio, next-intl, Tailwind, Radix/shadcn-style UI, Motion, and server-rendered Shiki code highlighting.

## Local setup

Use Node **24 LTS** (minimum 22.12) and pnpm 11.25.0:

```sh
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. English, Portuguese, Spanish, and French are served at `/en`, `/pt`, `/es`, and `/fr`. `/` negotiates Accept-Language; the locale cookie remembers the choice. The site runs with clearly marked local sample content when no Sanity project ID is set. Once configured, Sanity is authoritative: CMS failures surface as errors, and empty collections remain empty.

## Content Studio and Sanity setup

1. Create a Sanity project and production dataset at https://sanity.io/manage.
2. Set the public project ID and dataset in `.env.local`.
3. Add `http://localhost:3000` and `https://sthefanoc.com` as credential-enabled CORS origins.
4. Create a server-only Viewer token for `SANITY_API_READ_TOKEN`; never prefix it with `NEXT_PUBLIC_`.
5. Open `/studio` and sign in to Sanity. Authentication is controlled by Sanity, not a custom website account.
6. For optional seed content, create an Editor token, set `SANITY_API_WRITE_TOKEN`, and run `pnpm seed`. Everything is seeded as a draft with create-if-not-exists. Review and publish; existing content is never overwritten. Do not deploy the write token to Vercel.
7. Run `pnpm typegen` after schema changes. This extracts the schema and generates `sanity/types.ts` from GROQ queries. Commit generated types, not the extracted intermediate schema.

Site settings are pinned as a singleton. Writing, projects, and pages are grouped by language. Upload a CV as a PDF in Site settings. Historical dates and project details are marked for review; sample posts are noindexed and omitted from RSS/sitemaps. There is no old-blog import: the owner explicitly chose fresh placeholders.

### Writing and translating

Create an English Post with title, slug, stable `translationKey`, summary, Markdown body, tags, and publish date. Use the same translation key for every language version. Fill required alt text on uploaded images. Publish dates in the future are excluded from public queries; use Sanity scheduled publishing/releases for release timing. The hourly cache is a safety net; publishing webhooks make updates immediate.

Markdown supports GFM tables, task lists, footnotes, heading permalinks, and sanitized content. Raw HTML is intentionally disabled. Code example:

````md
```typescript title="lib/example.ts" showLineNumbers {2}
const message: string = 'Hello';
console.log(message);
```
````

Highlighting runs on the server. Only the copy enhancement is client-side. Copying excludes line numbers, filename, and button labels.

Use the document internationalization menu to create Portuguese, Spanish, or French translations, then run **AI Assist → Translate document**. For automatic translation on creation, deploy the schema with `pnpm exec sanity schema deploy` and set `NEXT_PUBLIC_SANITY_SCHEMA_ID` to its returned ID. With that configured, creating a translation from English automatically translates the new draft once; manual edits stay intact and publication is always yours. Sanity Agent Actions uses its experimental `vX` API and requires project access/AI credits. AI Assist requires Sanity Growth or higher. Translations stay editable and should be reviewed before publishing. Automatic drafts run only when creating a language version, never on every save. Without the schema ID, use AI Assist manually. Markdown is stored as text and is included in document translation. Keep code, slugs, URLs, and proper names intact when reviewing translations. Untranslated content falls back to English with a visible notice. Language switching follows translated slugs via the shared translation key.

### Visual editing and webhooks

The Presentation tab connects to `NEXT_PUBLIC_SITE_URL` (defaults to localhost when unset). For local editing set `NEXT_PUBLIC_SITE_URL=http://localhost:3000`. Preview activation validates Sanity's secret through `defineEnableDraftMode`; draft content uses the server-only read token and stega source maps. Click-to-edit overlays are only loaded in draft mode. Exit using the preview banner.

Create a signed Sanity webhook to `https://sthefanoc.com/api/revalidate`, trigger on create/update/delete, include `_type` in its projection, and set its secret to `SANITY_WEBHOOK_SECRET`. Exclude `drafts.**` changes if you only want published updates. The handler invalidates tagged content and localized layouts.

## Contact and newsletter

- Verify `sthefanoc.com` (or another sending domain) in Resend. Set `RESEND_API_KEY`, `RESEND_FROM`, and `CONTACT_EMAIL=sthefano@masteradin.com`.
- Register a Cloudflare Turnstile widget for localhost and your production hostname. Set both site and secret keys. Server verification checks hostname and action. Vercel preview forms require matching preview widget/origin settings; use separate preview configuration.
- Create an Upstash Redis database and set its REST URL and token. Rate limiting is five attempts per ten minutes per action/IP. On Vercel and Netlify, only each provider’s trusted connection IP header is used; other hosting needs a trusted proxy integration. Local requests share one rate-limit bucket.
- Generate `NEWSLETTER_TOKEN_SECRET` with `openssl rand -hex 32`.
- Create a Resend custom contact property named **locale** with type **string** before enabling the newsletter.

Forms fail closed if required credentials are absent. Contact messages use plain-text email, avoiding HTML injection, and send a localized receipt. The newsletter is called **Build Notes**, with an intended fortnightly cadence. Subscriptions first send a confirmation email. A 24-hour random, HMAC-indexed Redis token is consumed only after an explicit confirmation POST; email scanners cannot opt people in by following the link. Confirmation creates a subscribed Resend contact with locale metadata. A cooldown limits repeat email requests. The provider is behind `NewsletterProvider` in `lib/newsletter.ts`; replace its implementation to switch providers. Broadcast writing and sending remain manual in Resend; configure unsubscribe/footer information there. Never import unconfirmed contacts.

## Quality and deployment

```sh
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
pnpm exec lhci autorun
```

CI runs static checks, unit tests, production build, and Chromium/axe tests in both themes. A deployment-status workflow runs Lighthouse on successful Vercel previews. Protected previews need a Vercel protection-bypass mechanism before CI can crawl them. Lighthouse 95 is a target, not a guaranteed measured score. RSS excludes sample posts, so the initial feed is intentionally empty.

Import this existing Git repository into Vercel, select Next.js, use Node 24, and add environment variables from `.env.example`. Deploy a preview, verify forms with real credentials and check Sanity preview/webhooks, then connect `sthefanoc.com`. Vercel Analytics loads only when VERCEL_ENV=production, keeping local builds and previews free of analytics requests. No deployment is performed by local setup. CSP permits only this site and the required Sanity/Turnstile/analytics endpoints; Next.js uses an inline-script allowance for theme initialization and framework payloads. Studio framing is restricted to the same origin. Review security headers if introducing additional external scripts or a separately hosted Studio.

Legacy `/about`, `/services`, `/projects`, `/blog`, `/contact`, `/now`, and `/uses` redirect with 301 to English routes; nested old blog/project paths also redirect. Removed old blog posts intentionally resolve to the localized 404 because migration was declined. Add targeted redirects if specific legacy inbound links should be preserved.

### Add a locale

Add the locale to `lib/i18n/routing.ts`, create a message file with the exact English key structure, add it to Sanity's supported languages and language field list, and update the header language options. Extend email translations in `app/actions.ts`. Routing, sitemap, metadata alternates, feeds, and locale parameters use the routing list.

## Editorial checklist

The owner supplied current employment and tools, but not leadership scope, project outcomes, or testimonials. Leadership copy is framed as working principles; no management scope, client endorsements, or impact metrics are fabricated. Before launch, review old experience dates (especially Masteradin), education/certification details, both project case studies, and the three sample posts. Upload the CV and replace sample content. The project thumbnails are illustrative interface studies, not verified screenshots of historical applications.

TypeScript 7 supplies the native compiler through `@typescript/native`. The `typescript` package aliases the official TypeScript 6 compatibility API for ESLint/Next.js tooling, following Microsoft’s side-by-side guidance.

## Netlify deployment

Netlify supports this Next.js application through its automatically detected Next.js adapter. `netlify.toml` sets the build command to `pnpm build`, publish directory to `.next`, and Node to 24. Keep the framework adapter enabled; do not deploy this application as a plain static export.

Configure the variables from `.env.example` in Netlify's environment settings, including build-time public Sanity project/dataset variables and the canonical site URL. Do not add `SANITY_API_WRITE_TOKEN` to the hosting environment: it is only needed locally for seeding. A public Sanity dataset serves published content without the preview token; `SANITY_API_READ_TOKEN` is only used for Draft Mode.

Published posts, projects, pages, and technologies without usable slugs are excluded from public content and route generation. In Studio, generate the slug and publish the completed document when ready. Publishing does not overwrite the document or invent a slug automatically.

Keep your domain registered at Hostinger. Add the domain in Netlify's Domain management first, then apply the exact external-DNS records Netlify displays in Hostinger. A `www` subdomain generally uses a CNAME; the apex domain follows Netlify's displayed ALIAS/ANAME or A-record instructions. Keep mail-related MX and TXT records intact. Update Sanity CORS origins and Turnstile hostnames to include the domain you actually serve. Vercel Analytics remains disabled on Netlify; a different analytics provider can be configured separately.

### Netlify secret-scanning false positives

`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SANITY_DATASET`, and `NEXT_PUBLIC_SANITY_PROJECT_ID` are public configuration, not credentials. Next.js and the embedded Studio intentionally include them in browser bundles, content URLs, or page metadata. `netlify.toml` exempts exactly these three names through `SECRETS_SCAN_OMIT_KEYS`. All other secret scanning remains enabled. Never place API tokens in a `NEXT_PUBLIC_` variable or extend the exception to server-only credentials such as `SANITY_API_READ_TOKEN`, `SANITY_API_WRITE_TOKEN`, or `RESEND_API_KEY`.
