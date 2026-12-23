import { routing } from './i18n/routing';
import type { Content } from './content-types';
import {
  posts,
  projects,
  pages,
  experiences,
  qualifications,
  settings,
  technologies,
} from './content';

const collections = { post: posts, project: projects, page: pages };

function published(type: Content['_type']) {
  const now = Date.now();
  return collections[type]
    .filter((item) => item.slug?.trim() && Date.parse(item.publishedAt) <= now)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function getContents(type: Content['_type'], locale: string): Content[] {
  const groups = new Map<string, Content[]>();
  for (const item of published(type)) {
    const key = item.translationKey;
    groups.set(key, [...(groups.get(key) || []), item]);
  }
  return [...groups.values()].flatMap((group) => {
    const item =
      group.find((c) => c.language === locale) ||
      group.find((c) => c.language === routing.defaultLocale);
    return item
      ? [
          {
            ...item,
            translations: group.map((c) => ({
              language: c.language,
              slug: c.slug,
            })),
          },
        ]
      : [];
  });
}
export function getContent(
  type: 'post' | 'project' | 'page',
  slug: string,
  locale: string,
) {
  const items = getContents(type, locale);
  return items.find(
    (c) => c.slug === slug || c.translations?.some((t) => t.slug === slug),
  );
}

export function getExperiences() {
  return experiences;
}
export function getSettings() {
  return settings;
}
export function getTestimonials(locale: string) {
  return (
    settings.testimonials?.filter((item) => item.language === locale) ?? []
  );
}
export function getQualifications() {
  return qualifications;
}
export function getTechnologies() {
  return technologies.filter((item) => item.slug.trim());
}

export function getStaticContentParams(type: 'post' | 'project') {
  const slugs = [...new Set(published(type).map((item) => item.slug))];
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}
