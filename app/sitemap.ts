import { siteSlugs } from '@/lib/site-pages';
import type { MetadataRoute } from 'next';
import { getContents } from '@/lib/data';
import { env } from '@/lib/env';
import { routing } from '@/lib/i18n/routing';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = env.NEXT_PUBLIC_SITE_URL;
  const paths = [
    '',
    '/about',
    '/projects',
    '/blog',
    '/technologies',
    '/newsletter',
    '/contact',
    '/now',
    '/uses',
    ...siteSlugs.map((slug) => '/' + slug),
  ];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const path of paths)
      entries.push({
        url: `${base}/${locale}${path}`,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${base}/${l}${path}`]),
          ),
        },
      });
    for (const type of ['post', 'project'] as const) {
      for (const item of getContents(type, locale)) {
        if (item.sample || item.seo?.noindex) continue;
        const prefix = type === 'post' ? 'blog' : 'projects';
        entries.push({
          url: `${base}/${locale}/${prefix}/${item.slug}`,
          lastModified: item.updatedAt || item.publishedAt || undefined,
          alternates: {
            languages: Object.fromEntries(
              routing.locales.map((l) => [
                l,
                `${base}/${l}/${prefix}/${item.translations?.find((t) => t.language === l)?.slug || item.slug}`,
              ]),
            ),
          },
        });
      }
    }
  }
  return entries;
}
