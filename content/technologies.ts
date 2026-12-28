import type { Technology } from '@/lib/content-types';
export const currentTools = [
  'React',
  'TypeScript',
  'Django',
  'Cursor',
  'Codex',
  'Claude',
  'Webflow',
];

// Register technologies here before referencing them in content.
const names = [
  ...currentTools,
  'Next.js',
  'Tailwind CSS',
  'Redis',
  'Cloudflare Turnstile',
  'Resend',
  'Zod',
  'MongoDB',
  'Express',
  'Node.js',
  'Apollo Server',
  'Nexus',
  'GraphQL',
];
export const technologies: Technology[] = names.map((name) => ({
  _id: name,
  name,
  slug: name.toLowerCase().replaceAll('.', '').replaceAll(' ', '-'),
}));
