import { getStaticContentParams } from '@/lib/sanity/data';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/lib/sanity/data';
import { Markdown } from '@/components/markdown';
import { ProjectArt } from '@/components/project-art';
import { TranslationLinks } from '@/components/translation-links';
import { SanityImage } from '@/components/sanity-image';
import { pageMetadata, JsonLd } from '@/lib/seo';
import { env } from '@/lib/env';
type Props = { params: Promise<{ locale: string; slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const item = await getContent('project', slug, locale);
  return item
    ? pageMetadata(
        locale,
        `/projects/${item.slug}`,
        item.seo?.title || item.title,
        item.seo?.description || item.summary,
        item.translations,
        item.seo?.noindex,
      )
    : { title: 'Not found' };
}
export default async function Project({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const item = await getContent('project', slug, locale);
  if (!item) notFound();
  const t = await getTranslations('projects');
  const c = await getTranslations('common');
  return (
    <article className="container page-space project-detail">
      <TranslationLinks item={item} section="projects" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: item.title,
          description: item.summary,
          author: { '@type': 'Person', name: 'Sthefano Carvalho' },
          url: `${env.NEXT_PUBLIC_SITE_URL}/${locale}/projects/${item.slug}`,
        }}
      />
      <header className="page-intro">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h1>{item.title}</h1>
        <p>{item.summary}</p>
        {item.needsReview && <p className="notice">{c('review')}</p>}
        {item.language !== locale && <p className="notice">{c('fallback')}</p>}
      </header>
      {item.cover ? (
        <SanityImage image={item.cover} />
      ) : (
        <ProjectArt kind={item.slug} large />
      )}
      {!!item.links?.length && (
        <div className="project-links">
          {item.links.map((link) => (
            <a className="text-link" key={link.url} href={link.url}>
              {link.label}
            </a>
          ))}
        </div>
      )}
      <div className="case-meta">
        <div>
          <span className="eyebrow">{t('role')}</span>
          <p>{item.role}</p>
        </div>
        <div>
          <span className="eyebrow">{t('stack')}</span>
          <p>{item.technologies.join(' · ')}</p>
        </div>
        {item.period && (
          <div>
            <p>{item.period}</p>
          </div>
        )}
      </div>
      {!!item.gallery?.length && (
        <div className="project-gallery">
          {item.gallery.map((image, index) => (
            <SanityImage key={index} image={image} />
          ))}
        </div>
      )}
      <div className="case-body" lang={item.language}>
        {(['context', 'constraints', 'decisions'] as const).map(
          (key) =>
            item[key] && (
              <section key={key}>
                <h2>{t(key)}</h2>
                <Markdown body={item[key]!} />
              </section>
            ),
        )}
        <Markdown body={item.body} />
        {!!item.relatedPosts?.length && (
          <section>
            <h2>{c('related')}</h2>
            {item.relatedPosts.map((post) => (
              <p key={post._id}>
                <a className="text-link" href={`/${locale}/blog/${post.slug}`}>
                  {post.title}
                </a>
              </p>
            ))}
          </section>
        )}
        {(['outcome', 'learned'] as const).map(
          (key) =>
            item[key] && (
              <section key={key}>
                <h2>{t(key)}</h2>
                <Markdown body={item[key]!} />
              </section>
            ),
        )}
      </div>
    </article>
  );
}

export const revalidate = 3600;
export async function generateStaticParams() {
  return getStaticContentParams('project');
}
