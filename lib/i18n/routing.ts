import { defineRouting } from 'next-intl/routing';
export const routing = defineRouting({
  locales: ['en', 'es', 'pt', 'fr'],
  defaultLocale: 'en',
  alternateLinks: false,
  localePrefix: 'always',
  localeCookie: { maxAge: 31536000 },
});
export type Locale = (typeof routing.locales)[number];
