import { z } from 'zod';
import { routing } from './i18n/routing';
import type { Content } from './content-types';
import type * as LocalContent from './content';

const text = z.string().trim().min(1);
const locale = z.enum(routing.locales);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const date = z.union([z.iso.date(), z.iso.datetime({ offset: true })]);
const localPath = z
  .string()
  .regex(/^\/(?!.*\.\.)[\w./-]+$/)
  .refine((value) => !value.includes('//'));
const link = z.union([localPath, z.httpUrl()]);
const image = z.object({ src: localPath, alt: text });
const entry = z.object({
  _id: text,
  title: text,
  slug,
  language: locale,
  translationKey: text,
  translationMethod: z.enum(['ai', 'human']).optional(),
  summary: text,
  body: text,
  status: z.enum(['draft', 'published']),
  publishedAt: date,
  updatedAt: date.optional(),
  cover: image.optional(),
  gallery: z.array(image).optional(),
  links: z.array(z.object({ label: text, url: link })).optional(),
});

export function isPublic(item: Content, now = Date.now()) {
  return (
    item.status === 'published' &&
    !item.sample &&
    !item.needsReview &&
    !!item.slug.trim() &&
    Date.parse(item.publishedAt) <= now
  );
}

export function validateContent(data: typeof LocalContent) {
  const {
    posts,
    projects,
    pages,
    technologies,
    experiences,
    qualifications,
    settings,
  } = data;
  const ids = new Set<string>();
  for (const { _id } of [
    ...posts,
    ...projects,
    ...pages,
    ...technologies,
    ...experiences,
    ...qualifications,
    ...(settings.testimonials ?? []),
  ]) {
    if (ids.has(_id)) throw new Error('Duplicate ID: ' + _id);
    ids.add(text.parse(_id));
  }
  for (const cv of settings.cv ?? []) {
    locale.parse(cv.language);
    link.parse(cv.url);
  }
  for (const testimonial of settings.testimonials ?? []) {
    locale.parse(testimonial.language);
    text.parse(testimonial.name);
    text.parse(testimonial.quote);
  }
  for (const qualification of qualifications)
    if (qualification.url) link.parse(qualification.url);

  const names = new Set(technologies.map((t) => t.name));
  const paths = new Set(technologies.map((t) => slug.parse(t.slug)));
  if (paths.size !== technologies.length || names.size !== technologies.length)
    throw new Error('Duplicate technology name or slug');
  for (const name of [
    ...data.currentTools,
    ...[...posts, ...projects, ...pages, ...experiences].flatMap(
      (i) => i.technologies ?? [],
    ),
  ]) {
    if (!names.has(name)) throw new Error('Unknown technology: ' + name);
  }

  for (const [type, items] of Object.entries({
    post: posts,
    project: projects,
    page: pages,
  })) {
    const bySlug = new Map<string, string>();
    const translations = new Map<string, Content>();
    for (const item of items) {
      const result = entry.safeParse(item);
      if (!result.success)
        throw new Error(item._id + ': ' + result.error.message);
      if (
        item._type !== type ||
        (type === 'page' && !['now', 'uses'].includes(item.slug))
      )
        throw new Error('Invalid route: ' + item._id);
      if (
        item.translationMethod &&
        (type !== 'post' || item.language === routing.defaultLocale)
      )
        throw new Error('Invalid translation method for original: ' + item._id);
      // A shared slug is safe only for translations of the same work.
      if (
        bySlug.has(item.slug) &&
        bySlug.get(item.slug) !== item.translationKey
      )
        throw new Error('Duplicate slug: ' + item.slug);
      bySlug.set(item.slug, item.translationKey);
      const key = item.translationKey + ':' + item.language;
      if (translations.has(key))
        throw new Error('Duplicate translation: ' + key);
      translations.set(key, item);
      if (item.featured && !isPublic(item))
        throw new Error('Unpublished featured content: ' + item._id);
      if (item.status === 'published') {
        if (item.sample || item.needsReview)
          throw new Error('Unreviewed content: ' + item._id);
        if (type === 'project')
          z.object({
            role: text,
            context: text,
            constraints: text,
            decisions: text,
            outcome: text,
            learned: text,
          }).parse(item);
        for (const related of item.relatedPosts ?? []) {
          if (
            !posts.some(
              (post) =>
                post._id === related._id &&
                post.slug === related.slug &&
                isPublic(post, Date.parse(item.publishedAt)),
            )
          )
            throw new Error('Invalid related post: ' + related._id);
        }
      }
    }
    for (const item of items) {
      if (item.status !== 'published') continue;
      const fallback = translations.get(
        item.translationKey + ':' + routing.defaultLocale,
      );
      if (
        !fallback ||
        !isPublic(fallback, Date.parse(item.publishedAt)) ||
        (type === 'page' && fallback.slug !== item.slug)
      )
        throw new Error('Missing English fallback: ' + item._id);
    }
  }
}
