import type { Locale } from '@/lib/i18n/routing';
import { RepositoryLink } from '@/components/repository-link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContents, getTechnologies, getExperiences } from '@/lib/data';
import { currentTools } from '@/lib/content';
import { Link } from '@/lib/i18n/navigation';
import { PageIntro } from '@/components/page-intro';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  return pageMetadata(
    locale,
    `/technologies/${slug}`,
    slug,
    'Tools and the work behind them.',
  );
}
export default async function Technology({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('pages');
  const projects = getContents('project', locale);
  const posts = getContents('post', locale);
  const tool = getTechnologies().find((tool) => tool.slug === slug);
  const experience = getExperiences(locale);
  if (!tool) notFound();
  const relatedPosts = posts.filter((post) =>
    post.technologies.includes(tool.name),
  );
  return (
    <div className="container page-space simple-page">
      <PageIntro
        eyebrow="TOOLBOX"
        title={tool.name}
        intro={t(currentTools.includes(tool.name) ? 'current' : 'archive')}
      />
      {tool.description && <p className="mb-8">{tool.description}</p>}
      <h2>{t('evidence')}</h2>
      {tool.repository && (
        <p className="mt-6">
          <RepositoryLink repository={tool.repository} />
        </p>
      )}
      {experience
        .filter((e) => e.technologies?.includes(tool.name))
        .map((e) => (
          <p className="mt-6" key={e._id}>
            {e.role} · {e.company}
          </p>
        ))}
      {projects
        .filter((p) => p.technologies.includes(tool.name))
        .map((p) => (
          <p className="mt-6" key={p._id}>
            <Link className="text-link" href={`/projects/${p.slug}`}>
              {p.title}
            </Link>
          </p>
        ))}
      {relatedPosts.length > 0 && <h2 className="mt-12">{t('posts')}</h2>}
      {relatedPosts.map((p) => (
        <p className="mt-6" key={p._id}>
          <Link className="text-link" href={`/blog/${p.slug}`}>
            {p.title}
          </Link>
        </p>
      ))}
    </div>
  );
}
