import { isPublic, validateContent } from './validate-content';
import * as local from './content';
import { routing, type Locale } from './i18n/routing';
import type { Content } from './content-types';
validateContent(local);
const {
  posts,
  projects,
  pages,
  experiences,
  qualifications,
  settings,
  technologies,
} = local;

const collections = { post: posts, project: projects, page: pages };

function published(type: Content['_type']) {
  const now = Date.now();
  return collections[type]
    .filter((item) => isPublic(item, now))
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

export function getExperiences(locale: Locale = routing.defaultLocale) {
  return experiences
    .filter((item) => !item.needsReview)
    .map((item) => ({
      ...item,
      role: item.role[locale],
      description: item.description[locale],
    }));
}
export function getSettings() {
  return settings;
}
export function getTestimonials(locale: string) {
  return (
    settings.testimonials?.filter((item) => item.language === locale) ?? []
  );
}
export function getQualifications(locale: Locale = routing.defaultLocale) {
  return qualifications
    .filter((item) => !item.needsReview)
    .map((item) => ({
      ...item,
      title: typeof item.title === 'string' ? item.title : item.title[locale],
    }));
}
export function getTechnologies() {
  const visible = new Set([
    ...local.currentTools,
    ...[
      ...published('project'),
      ...published('post'),
      ...getExperiences(),
    ].flatMap((item) => item.technologies ?? []),
  ]);
  return technologies.filter(
    (item) => item.repository || visible.has(item.name),
  );
}

export function getStaticContentParams(type: 'post' | 'project') {
  const slugs = [...new Set(published(type).map((item) => item.slug))];
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}
