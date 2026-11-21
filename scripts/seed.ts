import { createClient } from 'next-sanity';
import { existsSync } from 'node:fs';
import {
  samplePosts,
  seedProjects,
  seedExperiences,
  allTools,
} from '../lib/seed-content';
if (existsSync('.env.local')) process.loadEnvFile('.env.local');
if (
  !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  !process.env.SANITY_API_WRITE_TOKEN
)
  throw new Error('Set Sanity project ID and write token before seeding.');
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  token: process.env.SANITY_API_WRITE_TOKEN,
  apiVersion: '2026-11-01',
  useCdn: false,
});
const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '-');
async function seed() {
  for (const name of allTools)
    await client.createIfNotExists({
      _id: `tech-${id(name)}`,
      _type: 'technology',
      name,
      slug: { _type: 'slug', current: id(name) },
    });
  for (const item of [...samplePosts, ...seedProjects]) {
    for (const tag of item.tags)
      await client.createIfNotExists({
        _id: `tag-${id(tag)}`,
        _type: 'tag',
        title: tag,
        slug: { _type: 'slug', current: id(tag) },
      });
    await client.createIfNotExists({
      ...item,
      _id: `drafts.${item._id}`,
      slug: { _type: 'slug', current: item.slug },
      publishedAt: new Date(item.publishedAt).toISOString(),
      technologies: item.technologies.map((name) => ({
        _type: 'reference',
        _key: id(name),
        _ref: `tech-${id(name)}`,
      })),
      tags: item.tags.map((name) => ({
        _type: 'reference',
        _key: id(name),
        _ref: `tag-${id(name)}`,
      })),
    });
  }
  for (const item of seedExperiences)
    await client.createIfNotExists({
      ...item,
      _id: `drafts.${item._id}`,
      _type: 'experience',
      technologies: item.technologies?.map((name) => ({
        _type: 'reference',
        _key: id(name),
        _ref: `tech-${id(name)}`,
      })),
    });
  await client.createIfNotExists({
    _id: 'drafts.siteSettings',
    _type: 'siteSettings',
    name: 'Sthefano Carvalho',
    contactEmail: 'sthefano@masteradin.com',
  });
  console.log(
    'Draft content seeded without overwriting existing documents. Review and publish in Studio.',
  );
}
seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
