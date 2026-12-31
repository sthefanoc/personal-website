import { RepositoryLink } from '@/components/repository-link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/page-intro';
import { getContents, getTechnologies } from '@/lib/data';
import { currentTools } from '@/lib/content';
import { Link } from '@/lib/i18n/navigation';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'pages' });
  return pageMetadata(
    locale,
    '/technologies',
    t('technologiesTitle'),
    t('technologiesIntro'),
  );
}
export default async function Technologies({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('pages');
  const projects = getContents('project', locale);
  const tools = getTechnologies();
  return (
    <div className="container page-space">
      <PageIntro
        eyebrow="TOOLBOX"
        title={t('technologiesTitle')}
        intro={t('technologiesIntro')}
      />
      <div className="technology-grid">
        {tools.map((tool) => (
          <article className="technology-card" key={tool._id}>
            <h2>
              <Link href={`/technologies/${tool.slug}`}>{tool.name}</Link>
            </h2>
            <p>
              {tool.description ||
                t(currentTools.includes(tool.name) ? 'current' : 'archive')}
            </p>
            {tool.proficiencyNote && <p>{tool.proficiencyNote}</p>}
            {tool.repository && <RepositoryLink repository={tool.repository} />}
            {projects
              .filter((p) => p.technologies.includes(tool.name))
              .map((p) => (
                <div key={p._id}>
                  <Link className="text-link" href={`/projects/${p.slug}`}>
                    {p.title}
                  </Link>
                </div>
              ))}
          </article>
        ))}
      </div>
    </div>
  );
}
