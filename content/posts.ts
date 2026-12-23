import type { Content } from '@/lib/content-types';

export const posts: Content[] = [
  {
    _id: 'post-markdown',
    _type: 'post',
    title: 'How to copy code from a highlighted Markdown block',
    slug: 'a-better-markdown-experience',
    language: 'en',
    translationKey: 'markdown',
    status: 'published',
    summary:
      'Copying a formatted code example should give you runnable source. Here’s how this blog keeps the filename and line numbers out of your editor.',
    tags: ['Engineering', 'Writing'],
    technologies: ['TypeScript', 'Next.js'],
    publishedAt: '2026-12-23',
    featured: true,
    body: `Try the Copy code button on the example below. Paste into a plain-text editor and check where the first line begins. You should see the export statement, with the indentation on the following lines intact.

\`\`\`typescript title="lib/greeting.ts" showLineNumbers {2-3}
export function greet(name: string): string {
  const trimmed = name.trim();
  return trimmed ? \`Hello, \${trimmed}!\` : 'Hello, friend!';
}
\`\`\`

## Find the source inside the figure

This site renders Markdown on the server. After sanitization, rehype-pretty-code adds syntax colors and wraps each line in its own element. The resulting figure can also contain a filename, a caption, and the button itself. Reading the whole figure would pull that extra text into the clipboard.

The copy handler scopes the search to the code element. Each highlighted line may contain several spans, so reading its text content joins the pieces back together.

\`\`\`typescript title="components/code-tools.tsx"
const lines = code.querySelectorAll('[data-line]');
await navigator.clipboard.writeText(
  lines.length
    ? Array.from(lines)
        .map((l) => l.textContent)
        .join('\\n')
    : code.textContent || '',
);
\`\`\`

## Keep the line breaks

A line can look separate in the browser because CSS displays it as a block. That visual break need not exist in the text. Joining the lines with an explicit newline preserves the shape of the function. The fallback also handles unhighlighted code. This reconstructs the displayed snippet, so it may differ from the original file in details like a trailing newline.

## Test the paste

A change to the highlighting plugin can alter the markup without changing the screenshot. The browser test grants clipboard access, clicks Copy code and reads the actual clipboard. It checks for a function declaration and a newline, then checks that neither the button label nor a leading line number slipped in. That last step catches a broken paste even when the button still says “Copied”.`,
  },
  {
    _id: 'post-contact',
    _type: 'post',
    status: 'published',
    slug: 'contact-form-delivery',
    translationKey: 'contact-form-delivery',
    language: 'en',
    title: 'When should a contact form say thanks?',
    summary:
      'One contact request can trigger two emails. Treating both as required can make a visitor submit the same message twice.',
    tags: ['Engineering', 'Product'],
    technologies: [
      'Next.js',
      'TypeScript',
      'Zod',
      'Redis',
      'Cloudflare Turnstile',
      'Resend',
    ],
    publishedAt: '2026-12-23',
    body: `Imagine you submit a question through a developer’s contact page. The mail service accepts it, then times out on the courtesy reply. If the form says “Try again”, you might send the same question twice.

## Follow a request

The contact form on this site calls a Next.js server action. Before asking the mail service to send anything, the action checks that its dependencies are configured and validates the submitted fields with Zod. A shared protection function checks a honeypot, applies a sliding window rate limit and verifies a Turnstile response for the expected hostname and action.

A configuration error deserves a clear message. The browser test runs without service credentials and checks that a completed form reports that the service is disconnected.

## Decide which operation matters

The first email carries the visitor’s message. The action checks the provider’s response for an error. Once the provider accepts the message, the action attempts a localized acknowledgment separately.

| Result | What the visitor should see |
| --- | --- |
| Validation fails | A prompt to correct the fields |
| The provider rejects the message | A delivery error |
| The message is accepted and the reply fails | Success |

This division matters because a visitor can correct an invalid field, but has no control over a failed courtesy reply.

## Know the limit of that guarantee

Acceptance by an email API still leaves delivery to the recipient’s mailbox uncertain. A lost network response can also leave the server unsure whether a request succeeded. A stronger design would assign an idempotency key to each submission and track delivery events separately. That would make it possible to retry the same request without creating another message.`,
  },
  {
    _id: 'post-boundaries',
    _type: 'post',
    status: 'draft',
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
    status: 'draft',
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
