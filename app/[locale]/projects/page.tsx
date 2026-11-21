import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContents } from '@/lib/sanity/data';
import { PageIntro } from '@/components/page-intro';
import { ProjectCard } from '@/components/content-cards';
import { ContentFilter } from '@/components/content-filter';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'projects' });
  return pageMetadata(locale, '/projects', t('title'), t('intro'));
}
export default async function Projects({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');
  const projects = await getContents('project', locale);
  return (
    <div className="container page-space">
      <PageIntro eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <ContentFilter
        kind="projects"
        entries={projects.map((item) => ({
          id: item._id,
          title: item.title,
          summary: item.summary,
          tags: item.technologies,
          node: <ProjectCard item={item} />,
        }))}
      />
    </div>
  );
}
