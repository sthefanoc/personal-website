import { beforeEach, describe, expect, it, vi } from 'vitest';
const { fetch, draftMode } = vi.hoisted(() => ({
  fetch: vi.fn(),
  draftMode: vi.fn(async () => ({ isEnabled: false })),
}));
vi.mock('server-only', () => ({}));
vi.mock('next/headers', () => ({ draftMode }));
vi.mock('../../lib/sanity/client', () => ({ sanityClient: { fetch } }));
vi.mock('../../lib/env', () => ({ env: {} }));
import {
  getContents,
  getStaticContentParams,
  getTechnologies,
} from '../../lib/sanity/data';
import { samplePosts, seedProjects } from '../../lib/seed-content';
import { routing } from '../../lib/i18n/routing';
beforeEach(() => {
  fetch.mockReset();
});
describe('published CMS content routing', () => {
  for (const type of ['post', 'project'] as const) {
    it(`omits incomplete ${type} documents from static routes and public content`, async () => {
      const complete = type === 'post' ? samplePosts[0] : seedProjects[0];
      const items = [
        complete,
        ...[
          null,
          undefined,
          '',
          '   ',
          { _type: 'slug', current: 'unprojected' },
        ].map((slug, i) => ({
          ...complete,
          _id: `incomplete-${i}`,
          translationKey: `incomplete-${i}`,
          slug,
        })),
      ];
      fetch.mockResolvedValue(items);
      const params = await getStaticContentParams(type);
      expect(params).toEqual(
        routing.locales.map((locale) => ({ locale, slug: complete.slug })),
      );
      expect((await getContents(type, 'en')).map((item) => item._id)).toEqual([
        complete._id,
      ]);
    });
  }
  it('deduplicates shared slugs across language documents', async () => {
    fetch.mockResolvedValue([
      { ...samplePosts[0], language: 'en' },
      { ...samplePosts[0], _id: 'translated', language: 'pt' },
    ]);
    expect(await getStaticContentParams('post')).toHaveLength(
      routing.locales.length,
    );
  });
  it('returns no routes for an empty or incomplete-only collection', async () => {
    fetch.mockResolvedValue([{ ...samplePosts[0], slug: null }]);
    expect(await getStaticContentParams('post')).toEqual([]);
    fetch.mockResolvedValue([]);
    expect(await getStaticContentParams('post')).toEqual([]);
  });
  it('does not generate technology links for missing slugs', async () => {
    fetch.mockResolvedValue([
      { _id: 'ok', name: 'React', slug: 'react' },
      { _id: 'incomplete', name: 'Django', slug: null },
    ]);
    expect((await getTechnologies()).map((item) => item.slug)).toEqual([
      'react',
    ]);
  });
});
