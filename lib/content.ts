import type {
  Content,
  Experience,
  Settings,
  Qualification,
  Technology,
} from './content-types';
export const posts: Content[] = [
  {
    _id: 'post-markdown',
    _type: 'post',
    title: 'A small guide to a better Markdown experience',
    slug: 'a-better-markdown-experience',
    language: 'en',
    translationKey: 'markdown',
    summary:
      'Good typography, useful code examples, and the little details that make technical writing easier to read.',
    tags: ['Engineering', 'Writing'],
    technologies: ['TypeScript', 'Next.js'],
    publishedAt: '2026-11-20',
    featured: true,
    sample: true,
    body: `> **Sample article.** This entry demonstrates the publishing experience. It is not a migrated post or a claim about a production project.

## Make the example useful

A good code example gives the reader enough context to try something themselves. Here is a small typed function:

\`\`\`typescript title="lib/greeting.ts" showLineNumbers {2-3}
export function greet(name: string): string {
  const trimmed = name.trim();
  return trimmed ? \`Hello, \${trimmed}!\` : 'Hello, friend!';
}
\`\`\`

Use the **Copy code** button to copy the entire snippet, without line numbers. You can reach it with the keyboard, too.

## A backend example

The same idea applies to a Django view: keep the example small enough to understand, and show the boundary clearly.

\`\`\`python title="views.py" showLineNumbers {4}
from django.http import JsonResponse

def health(request):
    return JsonResponse({"status": "ok"})
\`\`\`

## A checklist for publishing

- [x] Explain the problem before the solution
- [x] Use descriptive headings with shareable anchors
- [x] Include a filename and language for code blocks
- [ ] Replace this sample with a real article

## Trade-offs at a glance

| Choice | Benefit | Cost |
| :--- | :--- | :--- |
| Server-side highlighting | No highlighter shipped to the browser | A little work at build time |
| Markdown | Portable, readable content | Fewer visual layout controls |
| Small examples | Easier to follow | Some context must be explained |

### One final detail

Typography is part of the interface. Keep paragraphs readable, give code room to breathe, and make links recognizable.[^access]

[^access]: Accessibility also means clear focus states, predictable navigation, and respect for reduced-motion preferences.
`,
  },
  {
    _id: 'post-boundaries',
    _type: 'post',
    title: 'Good interfaces start with clear boundaries',
    slug: 'clear-boundaries',
    language: 'en',
    translationKey: 'boundaries',
    summary:
      'A sample note on the handoff between a TypeScript frontend and a Python backend.',
    tags: ['Engineering', 'TypeScript'],
    technologies: ['TypeScript', 'React', 'Django'],
    publishedAt: '2026-11-18',
    sample: true,
    body: `> **Sample article.** Replace this illustrative piece with your own perspective before publishing.

## Start at the boundary

A frontend and a backend can move independently when they agree on a clear contract. Describe the inputs, the successful response, and the errors.

\`\`\`typescript title="types.ts" showLineNumbers
interface ProjectSummary {
  title: string;
  slug: string;
  technologies: string[];
}
\`\`\`

## Keep the feedback loop short

Validate input on the client to help people correct mistakes quickly. Validate again on the server, where the trust boundary actually lives.

## Write down the decisions

A short explanation of a trade-off often lasts longer than the implementation that prompted it. Keep it close to the code, and update it when the constraints change.
`,
  },
  {
    _id: 'post-business',
    _type: 'post',
    title: 'The questions before the code',
    slug: 'questions-before-code',
    language: 'en',
    translationKey: 'questions',
    summary:
      'A sample essay about bringing business context into everyday engineering decisions.',
    tags: ['Perspective', 'Business'],
    technologies: [],
    publishedAt: '2026-11-15',
    sample: true,
    body: `> **Sample article.** This is a placeholder for a future essay.

## Who is this for?

Before choosing a framework or drawing a database schema, understand the person who needs the outcome. What are they trying to do, and where are they getting stuck?

## What does success look like?

Make the desired outcome explicit. A fast implementation does not help if it solves the wrong problem.

## What can stay simple?

Every moving part has a cost. Ask which decisions are easy to change and which deserve more thought now.
`,
  },
];
export const projects: Content[] = [
  {
    _id: 'project-masteradin',
    _type: 'project',
    title: 'Masteradin Press',
    slug: 'masteradin-press',
    translationKey: 'masteradin',
    language: 'en',
    summary:
      'A press-release platform built with the MERN stack. A look back at an early full stack project.',
    tags: ['Web application', 'Full stack'],
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    publishedAt: '2020-01-01',
    featured: true,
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
    featured: true,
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
export const experiences: Experience[] = [
  {
    _id: 'exp-unwrapit',
    company: 'Unwrapit',
    role: 'Full stack developer',
    location: 'São Paulo, Brazil',
    startDate: '2022-10-01',
    description: 'React and TypeScript on the frontend. Django on the backend.',
    technologies: ['React', 'TypeScript', 'Django'],
  },
  {
    _id: 'exp-masteradin',
    company: 'Masteradin',
    role: 'Co-founder',
    startDate: '2018-01-01',
    description:
      'Process automation, web development, and digital growth. Dates and scope need review.',
    needsReview: true,
  },
  {
    _id: 'exp-unilever',
    company: 'Unilever',
    role: 'Business Intelligence Analyst',
    startDate: '2014-01-01',
    endDate: '2018-01-01',
    description:
      'Business analytics, investment analysis, dashboards, and business tools. Historical entry; details need review.',
    needsReview: true,
  },
  {
    _id: 'exp-intern',
    company: 'Unilever',
    role: 'Customer Marketing Intern',
    startDate: '2012-01-01',
    endDate: '2013-12-01',
    description:
      'Channel strategy, sales point operations, and financial management. Historical entry; details need review.',
    needsReview: true,
  },
];
export const currentTools = [
  'React',
  'TypeScript',
  'Django',
  'Cursor',
  'Codex',
  'Claude',
  'Webflow',
];

export const pages: Content[] = [];
export const settings: Settings = { cv: [], testimonials: [] };
export const qualifications: Qualification[] = [
  {
    _id: 'edu-mackenzie',
    _type: 'education',
    title: 'Economics',
    institution: 'Mackenzie',
    period: '2009–2014',
    needsReview: true,
  },
  {
    _id: 'edu-ufabc',
    _type: 'education',
    title: 'Computer Science',
    institution: 'UFABC',
    period: '2018–2019',
    description: 'Incomplete',
    needsReview: true,
  },
  {
    _id: 'edu-cxl',
    _type: 'certification',
    title: 'Growth Marketing Minidegree',
    institution: 'CXL Institute',
    period: '2020',
    needsReview: true,
  },
  {
    _id: 'cert-bootcamps',
    _type: 'certification',
    title: 'Fullstack Python · Front-end ReactJS · Become Remote',
    institution: 'Bootcamps',
    period: '2020',
    needsReview: true,
  },
];
const tools = new Set([
  ...currentTools,
  ...[...projects, ...posts, ...experiences].flatMap(
    (item) => item.technologies ?? [],
  ),
]);
export const technologies: Technology[] = Array.from(tools, (name) => ({
  _id: name,
  name,
  slug: name.toLowerCase().replaceAll('.', '').replaceAll(' ', '-'),
}));
