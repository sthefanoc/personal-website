import { describe, expect, it } from 'vitest';
import { posts, projects } from '../../lib/content';
import {
  getContents,
  getStaticContentParams,
  getContent,
  getTechnologies,
} from '../../lib/data';
import { routing } from '../../lib/i18n/routing';

describe('local content', () => {
  for (const type of ['post', 'project'] as const) {
    it(`generates unique ${type} routes for each locale`, () => {
      const items = type === 'post' ? posts : projects;
      const params = getStaticContentParams(type);
      expect(params).toHaveLength(
        new Set(params.map((p) => p.locale + '/' + p.slug)).size,
      );
      for (const locale of routing.locales) {
        for (const item of items.filter(
          (i) => Date.parse(i.publishedAt) <= Date.now(),
        )) {
          expect(params).toContainEqual({ locale, slug: item.slug });
          expect(getContent(type, item.slug, locale)?.translationKey).toBe(
            item.translationKey,
          );
        }
      }
    });
  }
  it('resolves translated slugs and falls back to English', () => {
    const original = { ...posts[0], publishedAt: '2000-01-01' };
    const translated = {
      ...original,
      language: 'pt',
      slug: 'traduzido',
      _id: 'pt',
    };
    const snapshot = posts.slice();
    try {
      posts.splice(
        0,
        posts.length,
        original,
        translated,
        { ...original, slug: ' ', translationKey: 'blank' },
        {
          ...original,
          slug: 'future',
          translationKey: 'future',
          publishedAt: '2999-01-01',
        },
      );
      expect(getContents('post', 'pt').map((p) => p.slug)).toEqual([
        'traduzido',
      ]);
      expect(getContent('post', original.slug, 'pt')?.slug).toBe('traduzido');
      expect(getContent('post', 'traduzido', 'fr')?.slug).toBe(original.slug);
      expect(getStaticContentParams('post')).toHaveLength(
        routing.locales.length * 2,
      );
    } finally {
      posts.splice(0, posts.length, ...snapshot);
    }
  });
  it('creates distinct technology routes', () => {
    const slugs = getTechnologies().map((t) => t.slug);
    expect(slugs).toContain('react');
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
