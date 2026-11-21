import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { ProjectArt } from './project-art';
import type { Content } from '@/lib/content-types';
export async function ProjectCard({ item }: { item: Content }) {
  const t = await getTranslations('common');
  return (
    <article className="project-card">
      <Link
        href={`/projects/${item.slug}`}
        className="art-link"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProjectArt kind={item.slug} />
      </Link>
      <div className="project-meta">
        <span>{item.tags?.[0] || 'Project'}</span>
        <span>{item.technologies.slice(0, 3).join(' / ')}</span>
      </div>
      <h3>
        <Link href={`/projects/${item.slug}`}>{item.title}</Link>
      </h3>
      <p>{item.summary}</p>
      <Link className="text-link" href={`/projects/${item.slug}`}>
        {t('view')}
      </Link>
    </article>
  );
}
export async function PostCard({ item }: { item: Content }) {
  const t = await getTranslations('common');
  const locale = await getLocale();
  return (
    <article className="post-row">
      <div className="post-date">
        <time dateTime={item.publishedAt}>
          {new Intl.DateTimeFormat(locale, {
            month: 'short',
            day: 'numeric',
            timeZone: 'UTC',
          }).format(new Date(item.publishedAt))}
        </time>
        <span>{new Date(item.publishedAt).getUTCFullYear()}</span>
      </div>
      <div>
        <div className="post-meta">
          <span>{item.tags?.[0]}</span>
          {item.sample && <span>{t('sample')}</span>}
        </div>
        <h3>
          <Link href={`/blog/${item.slug}`}>{item.title}</Link>
        </h3>
        <p>{item.summary}</p>
      </div>
      <span className="post-mark" aria-hidden="true">
        ↗
      </span>
    </article>
  );
}
