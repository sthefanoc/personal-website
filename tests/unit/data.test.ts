import { statSync } from 'node:fs';
import * as local from '../../lib/content';
import { validateContent } from '../../lib/validate-content';
import { describe, expect, it } from 'vitest';
import { posts, projects } from '../../lib/content';
import {
  getContents,
  getExperiences,
  getQualifications,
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
          (i) =>
            i.status === 'published' && Date.parse(i.publishedAt) <= Date.now(),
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
  it.each(routing.locales)(
    'provides localized work and education in %s',
    (locale) => {
      const jobs = getExperiences(locale);
      expect(jobs.filter((job) => job.company === 'Unilever')).toHaveLength(3);
      expect(
        jobs.filter((job) => !job.endDate).map((job) => job.company),
      ).toEqual(['Unwrapit']);
      for (const job of jobs) {
        expect(job.role).toBeTruthy();
        expect(job.description).toBeTruthy();
        if (job.endDate) expect(job.endDate > job.startDate).toBe(true);
      }
      expect(getQualifications(locale).map((q) => q.title)).toEqual(
        Array(5).fill(expect.any(String)),
      );
      expect(getTechnologies().map((tool) => tool.slug)).toContain('selenium');
    },
  );
  it('creates distinct technology routes', () => {
    const slugs = getTechnologies().map((t) => t.slug);
    expect(slugs).toContain('react');
    expect(getTechnologies()).toContainEqual(
      expect.objectContaining({ slug: 'socketio', repository: 'cidadezinha' }),
    );
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe('publication checks', () => {
  it('keeps drafts out of listings, detail pages, static routes and the technology index', () => {
    for (const type of ['post', 'project'] as const) {
      const all = type === 'post' ? posts : projects;
      const draft = {
        ...all[0],
        status: 'draft' as const,
        slug: 'future-draft',
        _id: 'draft-test',
        technologies: ['Draft tool'],
        translationKey: 'draft-test',
        featured: false,
      };
      local.technologies.push({
        _id: 'draft-tool',
        name: 'Draft tool',
        slug: 'draft-tool',
      });
      all.push(draft);
      try {
        expect(getTechnologies().map((tool) => tool.slug)).not.toContain(
          'draft-tool',
        );
        expect(getContent(type, draft.slug, 'en')).toBeUndefined();
        expect(getContents(type, 'en').map((item) => item._id)).not.toContain(
          draft._id,
        );
        expect(getStaticContentParams(type).map((p) => p.slug)).not.toContain(
          draft.slug,
        );
      } finally {
        all.pop();
        local.technologies.pop();
      }
    }
    const visible = new Set([
      ...local.currentTools,
      ...[
        ...routing.locales.flatMap((locale) => [
          ...getContents('post', locale),
          ...getContents('project', locale),
        ]),
        ...local.experiences.filter((e) => !e.needsReview),
      ].flatMap((item) => item.technologies ?? []),
    ]);
    for (const technology of getTechnologies()) {
      if (technology.repository) {
        expect(technology.repository).toMatch(/^[a-z0-9][a-z0-9.-]*$/);
      } else {
        expect(visible.has(technology.name)).toBe(true);
      }
    }
  });
  it('checks cover, gallery and CV files on disk', () => {
    const images = [...posts, ...projects, ...local.pages].flatMap((item) => [
      item.cover,
      ...(item.gallery ?? []),
    ]);
    const files = [
      ...images.map((image) => image?.src),
      ...(local.settings.cv?.map((cv) => cv.url) ?? []),
    ];
    for (const file of files) {
      if (file?.startsWith('/'))
        expect(statSync('public' + file).isFile(), file).toBe(true);
    }
  });
  it('rejects incomplete and misconfigured entries', () => {
    const first = posts[0];
    for (const change of [
      { sample: true },
      { needsReview: true },
      { status: 'draft' as const, featured: true },
      { slug: ' ' },
      { body: ' ' },
      { summary: '' },
      { language: 'de' },
      { language: 'pt' },
      { cover: { src: '/image.png' as const, alt: ' ' } },
      { technologies: ['Unknown'] },
      { links: [{ label: 'Unsafe', url: 'javascript:alert(1)' }] },
    ])
      expect(() =>
        validateContent({ ...local, posts: [{ ...first, ...change }] }),
      ).toThrow();
    expect(() =>
      validateContent({
        ...local,
        projects: [{ ...projects[0], outcome: '' }],
      }),
    ).toThrow();
  });
  it('allows shared slugs within a translation group and rejects collisions', () => {
    const first = posts[0];
    const pt = { ...first, language: 'pt', _id: 'translated' };
    const check = (item: typeof first) =>
      validateContent({ ...local, posts: [first, item] });
    expect(() => check(pt)).not.toThrow();
    expect(() => check(first)).toThrow(/Duplicate ID/);
    expect(() => check({ ...pt, translationKey: 'other' })).toThrow(
      /Duplicate slug/,
    );
    expect(() => check({ ...pt, language: 'en', slug: 'different' })).toThrow(
      /Duplicate translation/,
    );
  });
});
