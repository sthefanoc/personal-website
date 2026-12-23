# Sthefano Carvalho

Personal developer website: Next.js App Router, strict TypeScript, local TypeScript content, next-intl, Tailwind, Radix/shadcn-style UI, Motion, and server-rendered Shiki code highlighting.

## Local setup

Use Node **24 LTS** (minimum 22.12) and pnpm 11.25.0:

```sh
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. English, Portuguese, Spanish, and French are served at `/en`, `/pt`, `/es`, and `/fr`. `/` negotiates Accept-Language; the locale cookie remembers the choice.

## Local content

Edit the typed objects in `lib/content.ts` and rebuild to publish changes. The types live in `lib/content-types.ts`. Use `pnpm dev` to preview edits.

- Give each post, project, or page a unique `_id`, a nonempty slug, and an ISO publication date. Future entries are hidden until a render after their publication date. Rebuild for static routes and the sitemap.
- Share a `translationKey` across translations and set each entry’s `language`. Slugs can differ for posts and projects. Missing translations fall back to English. The Now and Uses pages use `messages/*.json` unless overridden in `pages` with slug `now` or `uses`.
- Put images and CVs in `public/`. Use a cover or gallery object such as `{ src: '/images/project.jpg', alt: 'Project dashboard' }`. Set CV links and localized testimonials in `settings`.
- Edit experience, qualifications, and current tools in the same file. The technology list includes tools referenced by projects, posts, and jobs.

Markdown supports GFM tables, task lists, footnotes, heading permalinks, and sanitized content. Raw HTML is intentionally disabled. Code example:

````md
```typescript title="lib/example.ts" showLineNumbers {2}
const message: string = 'Hello';
console.log(message);
```
````

Highlighting runs on the server. Only the copy enhancement is client-side. Copying excludes line numbers, filename, and button labels.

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

Import this existing Git repository into Vercel, select Next.js, use Node 24, and add environment variables from `.env.example`. Deploy a preview, verify forms with real credentials, then connect `sthefanoc.com`. Vercel Analytics loads only when VERCEL_ENV=production, keeping local builds and previews free of analytics requests. No deployment is performed by local setup.

Legacy `/about`, `/services`, `/projects`, `/blog`, `/contact`, `/now`, and `/uses` redirect with 301 to English routes; nested old blog/project paths also redirect. Removed old blog posts intentionally resolve to the localized 404 because migration was declined. Add targeted redirects if specific legacy inbound links should be preserved.

### Add a locale

Add the locale to `lib/i18n/routing.ts`, create a message file with the exact English key structure, and update the header language options. Extend email translations in `app/actions.ts`. Routing, sitemap, metadata alternates, feeds, and locale parameters use the routing list.

## Editorial checklist

The owner supplied current employment and tools, but not leadership scope, project outcomes, or testimonials. Leadership copy is framed as working principles; no management scope, client endorsements, or impact metrics are fabricated. Before launch, review old experience dates (especially Masteradin), education/certification details, both project case studies, and the three sample posts. Add the CV under `public/` and link it in `settings.cv` and replace sample content. The project thumbnails are illustrative interface studies, not verified screenshots of historical applications.

TypeScript 7 supplies the native compiler through `@typescript/native`. The `typescript` package aliases the official TypeScript 6 compatibility API for ESLint/Next.js tooling, following Microsoft’s side-by-side guidance.

## Netlify deployment

Netlify supports this Next.js application through its automatically detected Next.js adapter. `netlify.toml` sets the build command to `pnpm build`, publish directory to `.next`, and Node to 24. Keep the framework adapter enabled; do not deploy this application as a plain static export.

Configure the variables from `.env.example` in Netlify's environment settings, including the canonical site URL.

Keep your domain registered at Hostinger. Add the domain in Netlify's Domain management first, then apply the exact external-DNS records Netlify displays in Hostinger. A `www` subdomain generally uses a CNAME; the apex domain follows Netlify's displayed ALIAS/ANAME or A-record instructions. Keep mail-related MX and TXT records intact. Update Turnstile hostnames to include the domain you actually serve. Vercel Analytics remains disabled on Netlify; a different analytics provider can be configured separately.

### Netlify secret-scanning false positives

Only `NEXT_PUBLIC_SITE_URL` is exempt from secret scanning in `netlify.toml`. Keep credentials server-only.
