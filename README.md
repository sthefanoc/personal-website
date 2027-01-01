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

Edit the typed objects in `content/posts.ts`, `content/projects.ts`, and `content/profile.ts` and rebuild to publish changes. The types live in `lib/content-types.ts`. Use `pnpm dev` to preview edits.

- Give each post, project, or page a unique `_id`, a nonempty slug, and an ISO publication date. Use `status: 'draft'` until the entry is ready. To publish, remove `sample` and `needsReview`, complete all case study fields for projects, then set `status: 'published'`. Only live entries can be featured. Future entries are hidden until a render after their publication date. Rebuild for static routes and the sitemap.
- Share a `translationKey` across translations and set each entry’s `language`. Slugs can differ for posts and projects. Missing translations fall back to English. The Now and Uses pages use `messages/*.json` unless overridden in `lib/content.ts` in `pages` with slug `now` or `uses`.
- Put images and CVs in `public/`. Use a cover or gallery object such as `{ src: '/images/project.jpg', alt: 'Project dashboard' }`. Set CV links and localized testimonials in `settings`.
- Keep unverified work history and qualifications marked `needsReview` to hide them. Register technology names in `content/technologies.ts` before referencing them. The public list includes current tools and tools used in published work.
- Run `pnpm test` to verify image and CV files. The data module checks content with Zod when the site builds, including duplicate routes, missing English originals, unsupported languages, and unsafe links.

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

CI runs static checks, unit tests, production build, and Chromium/axe tests in both themes. A deployment-status workflow runs Lighthouse on successful Vercel previews. Protected previews need a Vercel protection-bypass mechanism before CI can crawl them. Lighthouse 95 is a target, not a guaranteed measured score. RSS excludes drafts, samples, and posts marked noindex.

Import this existing Git repository into Vercel, select Next.js, use Node 24, and add environment variables from `.env.example`. Deploy a preview, verify forms with real credentials, then connect `sthefanoc.com`. Vercel Analytics loads only when VERCEL_ENV=production, keeping local builds and previews free of analytics requests. No deployment is performed by local setup.

Legacy `/about`, `/services`, `/projects`, `/blog`, `/contact`, `/now`, and `/uses` redirect with 301 to English routes; nested old blog/project paths also redirect. Removed old blog posts intentionally resolve to the localized 404 because migration was declined. Add targeted redirects if specific legacy inbound links should be preserved.

### Add a locale

Add the locale to `lib/i18n/routing.ts`, create a message file with the exact English key structure, and update the header language options. Extend email translations in `app/actions.ts`. Routing, sitemap, metadata alternates, feeds, and locale parameters use the routing list.

## Editorial checklist

Review old employment dates, education, and historical case studies before publishing them. Use only verified outcomes and testimonials with permission. Drafts are hidden from site visitors but remain readable in the repository. Keep confidential material out of all content files.

TypeScript 7 supplies the native compiler through `@typescript/native`. The `typescript` package aliases the official TypeScript 6 compatibility API for ESLint/Next.js tooling, following Microsoft’s side-by-side guidance.

## Netlify deployment

Netlify supports this Next.js application through its automatically detected Next.js adapter. `netlify.toml` sets the build command to `pnpm build`, publish directory to `.next`, and Node to 24. Keep the framework adapter enabled; do not deploy this application as a plain static export.

Configure the variables from `.env.example` in Netlify's environment settings, including the canonical site URL.

Keep your domain registered at Hostinger. Add the domain in Netlify's Domain management first, then apply the exact external-DNS records Netlify displays in Hostinger. A `www` subdomain generally uses a CNAME; the apex domain follows Netlify's displayed ALIAS/ANAME or A-record instructions. Keep mail-related MX and TXT records intact. Update Turnstile hostnames to include the domain you actually serve. Vercel Analytics remains disabled on Netlify; a different analytics provider can be configured separately.

### Netlify secret-scanning false positives

Only `NEXT_PUBLIC_SITE_URL` is exempt from secret scanning in `netlify.toml`. Keep credentials server-only.

## Cloudflare Workers Builds

Use the Worker name `personal-website`, the production branch `production`, build command `pnpm run build`, production deploy command `npx wrangler deploy` and non-production command `npx wrangler preview`. Workers Builds sets `WORKERS_CI=1`, which selects OpenNext. Other hosts and the test suite keep the usual Next.js build.

To verify the bundle locally without publishing, run `WORKERS_CI=1 pnpm run build` followed by `pnpm exec wrangler deploy --dry-run`. Check that the compressed size stays under your plan limit and that the self-reference matches the Worker name. Preview bindings are separate from production. Keep production credentials out of preview environments.

The highlighter includes JavaScript and TypeScript to keep the Worker small. Register additional grammars in `lib/highlighter.ts` when adding code examples and check the bundle size again.

## Editorial batches

Open this checkout in a new Codex session and ask `$editorial-orchestrator Run the next editorial batch`. To work on just one brief, ask `$editorial-orchestrator Draft article 02`. To continue interrupted work, ask `$editorial-orchestrator Resume started articles`.

The [skill](.agents/skills/editorial-orchestrator/SKILL.md) delegates writing and review inside Codex. The CLI manages the [backlog](editorial/plan.md) locally. It makes no model calls, creates no external tickets and never deploys.

```sh
pnpm editorial next       # Preview five eligible articles
pnpm editorial show 02    # Inspect a brief and its assigned tasks
pnpm editorial resume     # List started work and blockers
pnpm editorial status     # Inspect the full backlog
```

Use one orchestrator at a time. Commit `editorial/progress.json` alongside finished work to resume from another checkout. Treat every tracked note as public. Keep sensitive interview material outside the repository. See [the implementation walkthrough](docs/editorial-orchestrator.md) for an example.
