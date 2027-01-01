import type { Locale } from './i18n/routing';

export type Content = {
  _id: string;
  _type: 'post' | 'project' | 'page';
  status: 'draft' | 'published';
  title: string;
  slug: string;
  language: string;
  translationKey: string;
  translationMethod?: 'ai' | 'human';
  summary: string;
  body: string;
  tags: string[];
  technologies: string[];
  publishedAt: string;
  updatedAt?: string;
  featured?: boolean;
  sample?: boolean;
  needsReview?: boolean;
  order?: number;
  links?: { label: string; url: string }[];
  gallery?: NonNullable<Content['cover']>[];
  blocks?: { _key: string; heading?: string; body?: string }[];
  relatedPosts?: { _id: string; title: string; slug: string }[];
  role?: string;
  teamSize?: number;
  period?: string;
  context?: string;
  constraints?: string;
  decisions?: string;
  outcome?: string;
  learned?: string;
  seo?: { title?: string; description?: string; noindex?: boolean };
  cover?: { src: `/${string}`; alt: string };
  translations?: { language: string; slug: string }[];
};
export type Experience = {
  _id: string;
  company: string;
  role: Record<Locale, string>;
  location?: string;
  startDate: string;
  endDate?: string;
  description: Record<Locale, string>;
  achievements?: string[];
  teamSize?: number;
  peopleManaged?: number;
  technologies?: string[];
  needsReview?: boolean;
};
export type Settings = {
  headline?: string;
  shortBio?: string;
  cv?: { language: string; url: string }[];
  testimonials?: {
    language: string;
    _id: string;
    name: string;
    role: string;
    company: string;
    quote: string;
  }[];
};

export type Qualification = {
  _id: string;
  _type: 'education' | 'certification';
  title: string | Record<Locale, string>;
  institution: string;
  period?: string;
  description?: string;
  url?: string;
  needsReview?: boolean;
};
export type Technology = {
  _id: string;
  name: string;
  slug: string;
  category?: string;
  description?: string;
  repository?: string;
  proficiencyNote?: string;
};
