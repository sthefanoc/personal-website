export const primaryPages = ['about', 'projects', 'blog', 'resume'] as const;
export const secondaryPages = [
  'engineering',
  'technologies',
  'uses',
  'now',
  'newsletter',
  'changelog',
  'privacy',
] as const;

export const allPages = [
  'home',
  ...primaryPages,
  'contact',
  ...secondaryPages,
] as const;
