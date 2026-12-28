import type { Content } from '@/lib/content-types';

export const projects: Content[] = [
  {
    _id: 'project-personal-website',
    _type: 'project',
    status: 'published',
    language: 'en',
    slug: 'personal-website',
    translationKey: 'personal-website',
    title: 'Personal website',
    summary:
      'One portfolio, four languages. How a shared publishing rule keeps the homepage, RSS feed and sitemap in sync.',
    publishedAt: '2026-12-23',
    featured: true,
    role: 'Full stack development',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    tags: ['Portfolio', 'Web application'],
    links: [
      {
        label: 'View source on GitHub',
        url: 'https://github.com/sthefanoc/personal-website',
      },
    ],
    context:
      'A visitor may discover an article through search, a feed reader or the homepage. An unfinished project that disappears from the homepage could still turn up in search if another part of the site links to it.',
    constraints:
      'The site serves English, Portuguese, Spanish and French. An article can appear in English before its translation is ready. Its translated URL may also have a different slug.',
    decisions:
      'The content lives alongside the application as typed objects. Changes to a post can travel through the same review as changes to its renderer. This removes a remote read from the publishing path, at the cost of requiring a rebuild to ship edits.',
    body: `## From an edit to a route

\`\`\`text
Local content
    ↓
Schema and reference checks
    ↓
Publication status and date
    ↓
Translation key
    ├─ Localized pages
    ├─ RSS feed
    └─ Sitemap
\`\`\`

Consider a Portuguese reader opening a link to an English article. The data layer groups published versions by a stable key, looks for Portuguese, and falls back to English. The page flags the fallback and keeps the surrounding navigation in Portuguese. When a translation becomes available, either slug can resolve to it.

## Check the contract

Unit tests exercise translated routes and publication rules. Browser tests switch languages inside an article and check the fallback notice. These tests cover different failure modes. The route can resolve correctly even when the page forgets to tell the reader that the language changed.`,
    outcome:
      'Posts and projects share a publication filter. A draft stays out of listing pages, static route generation and direct article lookups. The feed and sitemap use the same source and also respect indexing preferences.',
    learned:
      'A route slug makes a good address and a poor identity. Keeping a stable translation key lets each language use a natural URL while preserving the relationship between versions.',
  },
  {
    _id: 'project-masteradin',
    _type: 'project',
    status: 'draft',
    title: 'Masteradin Press',
    slug: 'masteradin-press',
    translationKey: 'masteradin',
    language: 'en',
    summary:
      'A press-release platform built with the MERN stack. A look back at an early full stack project.',
    tags: ['Web application', 'Full stack'],
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    publishedAt: '2020-01-01',
    needsReview: true,
    role: 'Full stack development',
    period: 'Historical project · dates to be reviewed',
    context:
      'A press-release platform from my earlier work at Masteradin. This draft records the known project and stack; the original problem and audience still need my review.',
    constraints:
      'Historical details, team size, and scope have not yet been verified.',
    decisions:
      'The project used MongoDB, Express, React, and Node.js. The reasons for those choices will be documented after reviewing the original project.',
    outcome:
      'Outcome and metrics have not yet been documented. No impact numbers are claimed here.',
    learned:
      'A retrospective will be added after reviewing the implementation and its context.',
    body: '## What I built\n\nA MERN press-release platform. This case study is a draft; implementation details will be added after review.',
  },
  {
    _id: 'project-resume',
    _type: 'project',
    status: 'draft',
    title: 'SthefanoC Resumé',
    slug: 'sthefanoc-resume',
    translationKey: 'resume',
    language: 'en',
    summary:
      'A résumé served as a GraphQL API. Personal information, modeled as structured data.',
    tags: ['GraphQL API', 'Developer tools'],
    technologies: [
      'Next.js',
      'TypeScript',
      'Apollo Server',
      'Nexus',
      'GraphQL',
    ],
    publishedAt: '2020-01-01',
    needsReview: true,
    role: 'Full stack development',
    period: 'Historical project · dates to be reviewed',
    context:
      'A personal résumé API built with Next.js, Apollo Server, and Nexus. The project explored presenting résumé information through GraphQL.',
    constraints: 'The original timeline and constraints still need review.',
    decisions:
      'The known stack combines Next.js with Apollo Server and Nexus. A fuller account of the trade-offs will follow a review of the repository.',
    outcome:
      'No usage or business metrics have been verified for this historical project.',
    learned:
      'A retrospective will be added after reviewing the original implementation.',
    body: '## What I built\n\nA GraphQL résumé API. This case study is a draft; the original schema and examples will be added after review.',
  },
];
