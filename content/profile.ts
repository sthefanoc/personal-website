import type { Experience, Qualification, Settings } from '@/lib/content-types';
export const experiences: Experience[] = [
  {
    _id: 'exp-unwrapit',
    company: 'Unwrapit',
    role: 'Full stack developer',
    location: 'São Paulo, Brazil',
    startDate: '2022-10-01',
    description: 'React and TypeScript on the frontend. Django on the backend.',
    technologies: ['React', 'TypeScript', 'Django'],
  },
  {
    _id: 'exp-masteradin',
    company: 'Masteradin',
    role: 'Co-founder',
    startDate: '2018-01-01',
    description:
      'Process automation, web development, and digital growth. Dates and scope need review.',
    needsReview: true,
  },
  {
    _id: 'exp-unilever',
    company: 'Unilever',
    role: 'Business Intelligence Analyst',
    startDate: '2014-01-01',
    endDate: '2018-01-01',
    description:
      'Business analytics, investment analysis, dashboards, and business tools. Historical entry; details need review.',
    needsReview: true,
  },
  {
    _id: 'exp-intern',
    company: 'Unilever',
    role: 'Customer Marketing Intern',
    startDate: '2012-01-01',
    endDate: '2013-12-01',
    description:
      'Channel strategy, sales point operations, and financial management. Historical entry; details need review.',
    needsReview: true,
  },
];

export const settings: Settings = { cv: [], testimonials: [] };
export const qualifications: Qualification[] = [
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
