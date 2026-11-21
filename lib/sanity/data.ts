import 'server-only';
import { stegaClean } from 'next-sanity';
import { draftMode } from 'next/headers';
import { sanityClient } from './client';
import {
  CONTENT_QUERY,
  QUALIFICATIONS_QUERY,
  TECHNOLOGIES_QUERY,
  EXPERIENCE_QUERY,
  SETTINGS_QUERY,
  TESTIMONIAL_QUERY,
} from './queries';
import { env } from '@/lib/env';
import { routing } from '@/lib/i18n/routing';
import { samplePosts, seedProjects, seedExperiences } from '@/lib/seed-content';
import type { Content, Experience, Settings } from '@/lib/content-types';
function hasSlug<T extends { slug: unknown }>(
  item: T,
): item is T & { slug: string } {
  return typeof item.slug === 'string' && item.slug.trim().length > 0;
}
async function query<T>(
  query: string,
  params: Record<string, string>,
): Promise<T> {
  const preview = (await draftMode()).isEnabled;
  return sanityClient!.fetch<T>(query, params, {
    perspective: preview ? 'drafts' : 'published',
    token: preview ? env.SANITY_API_READ_TOKEN : undefined,
    stega: preview,
    useCdn: !preview,
    next: { revalidate: preview ? 0 : 3600, tags: ['content'] },
  });
}
export async function getContents(
  type: 'post' | 'project' | 'page',
  locale: string,
): Promise<Content[]> {
  const all = sanityClient
    ? await query<Content[]>(CONTENT_QUERY, { type })
    : type === 'post'
      ? samplePosts
      : type === 'project'
        ? seedProjects
        : [];
  const groups = new Map<string, Content[]>();
  for (const item of all.filter(hasSlug)) {
    item.body ??= '';
    item.summary ??= '';
    item.tags ??= [];
    item.technologies ??= [];
    const key = stegaClean(item.translationKey || item._id);
    groups.set(key, [...(groups.get(key) || []), item]);
  }
  return [...groups.values()].flatMap((group) => {
    const item =
      group.find((c) => c.language === locale) ||
      group.find((c) => c.language === 'en');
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
export async function getContent(
  type: 'post' | 'project' | 'page',
  slug: string,
  locale: string,
) {
  const items = await getContents(type, locale);
  return items.find(
    (c) => c.slug === slug || c.translations?.some((t) => t.slug === slug),
  );
}
export async function getExperiences(): Promise<Experience[]> {
  return sanityClient
    ? query<Experience[]>(EXPERIENCE_QUERY, {})
    : seedExperiences;
}
export async function getSettings(): Promise<Settings | null> {
  return sanityClient ? query<Settings | null>(SETTINGS_QUERY, {}) : null;
}
export async function getTestimonials(
  locale: string,
): Promise<NonNullable<Settings['testimonials']>> {
  return sanityClient ? query(TESTIMONIAL_QUERY, { locale }) : [];
}

export async function getStaticContentParams(type: 'post' | 'project') {
  const items = sanityClient
    ? await sanityClient.fetch<Content[]>(
        CONTENT_QUERY,
        { type },
        { perspective: 'published', stega: false, useCdn: false },
      )
    : type === 'post'
      ? samplePosts
      : seedProjects;
  const slugs = [...new Set(items.filter(hasSlug).map((item) => item.slug))];
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export type Qualification = {
  _id: string;
  _type: 'education' | 'certification';
  title: string;
  institution: string;
  period?: string;
  description?: string;
  url?: string;
  needsReview?: boolean;
};
export async function getQualifications(): Promise<Qualification[]> {
  return sanityClient
    ? query(QUALIFICATIONS_QUERY, {})
    : [
        {
          _id: 'edu-mackenzie',
          _type: 'education',
          title: 'Economics',
          institution: 'Mackenzie',
          period: '2009–2014',
          needsReview: true,
        },
        {
          _id: 'edu-ufabc',
          _type: 'education',
          title: 'Computer Science',
          institution: 'UFABC',
          period: '2018–2019',
          description: 'Incomplete',
          needsReview: true,
        },
        {
          _id: 'edu-cxl',
          _type: 'certification',
          title: 'Growth Marketing Minidegree',
          institution: 'CXL Institute',
          period: '2020',
          needsReview: true,
        },
        {
          _id: 'cert-bootcamps',
          _type: 'certification',
          title: 'Fullstack Python · Front-end ReactJS · Become Remote',
          institution: 'Bootcamps',
          period: '2020',
          needsReview: true,
        },
      ];
}
export type Technology = {
  _id: string;
  name: string;
  slug: string;
  category?: string;
  description?: string;
  proficiencyNote?: string;
};
export async function getTechnologies(): Promise<Technology[]> {
  const { allTools } = await import('@/lib/seed-content');
  return sanityClient
    ? (await query<Technology[]>(TECHNOLOGIES_QUERY, {})).filter(hasSlug)
    : allTools.map((name) => ({
        _id: name,
        name,
        slug: name.toLowerCase().replaceAll('.', '').replaceAll(' ', '-'),
      }));
}
