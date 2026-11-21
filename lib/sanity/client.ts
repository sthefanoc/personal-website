import { createClient } from 'next-sanity';
import { env } from '@/lib/env';
export const sanityClient = env.NEXT_PUBLIC_SANITY_PROJECT_ID
  ? createClient({
      projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion: '2026-11-01',
      useCdn: true,
      stega: { studioUrl: '/studio' },
    })
  : null;
