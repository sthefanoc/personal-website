import { TranslationNotice } from '@/components/translation-notice';
import { getStaticContentParams } from '@/lib/data';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent, getContents } from '@/lib/data';
import { Markdown } from '@/components/markdown';
import { TableOfContents } from '@/components/toc';
import { NewsletterForm } from '@/components/forms';
import { TranslationLinks } from '@/components/translation-links';
import { ContentImage } from '@/components/content-image';
import { Link } from '@/lib/i18n/navigation';
import { pageMetadata, JsonLd } from '@/lib/seo';
import { readingTime } from '@/lib/markdown';
import { env } from '@/lib/env';
type Props = { params: Promise<{ locale: string; slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const post = getContent('post', slug, locale);
  return post
    ? pageMetadata(
        locale,
        `/blog/${post.slug}`,
        post.seo?.title || post.title,
        post.seo?.description || post.summary,
        post.translations,
        post.seo?.noindex || post.sample,
      )
    : { title: 'Not found' };
}
export default async function Post({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getContent('post', slug, locale);
  if (!post) notFound();
  const t = await getTranslations('common');
  const posts = getContents('post', locale);
  const index = posts.findIndex((p) => p._id === post._id);
  const related = posts
    .filter(
      (p) =>
        p._id !== post._id && p.tags.some((tag) => post.tags.includes(tag)),
    )
    .slice(0, 2);
  return (
    <article className="container article-page">
      <TranslationLinks item={post} section="blog" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.summary,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          author: {
            '@type': 'Person',
            name: 'Sthefano Carvalho',
            url: env.NEXT_PUBLIC_SITE_URL,
          },
          inLanguage: post.language,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${env.NEXT_PUBLIC_SITE_URL}/${locale}`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Blog',
              item: `${env.NEXT_PUBLIC_SITE_URL}/${locale}/blog`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: post.title,
              item: `${env.NEXT_PUBLIC_SITE_URL}/${locale}/blog/${post.slug}`,
            },
          ],
        }}
      />
      <header className="article-header">
        <Link className="eyebrow" href="/blog">
          THE NOTEBOOK
        </Link>
        <div className="article-tags">
          {post.tags.map((tag) => (
            <Link key={tag} href={`/blog/tag/${encodeURIComponent(tag)}`}>
              {tag}
            </Link>
          ))}
        </div>
        <h1>{post.title}</h1>
        <p className="article-summary">{post.summary}</p>
        <div className="article-meta">
          <span>Sthefano Carvalho</span>
          <time dateTime={post.publishedAt}>
            {new Intl.DateTimeFormat(locale, {
              dateStyle: 'long',
              timeZone: 'UTC',
            }).format(new Date(post.publishedAt))}
          </time>
          <span>{t('minutes', { count: readingTime(post.body) })}</span>
          {post.updatedAt && (
            <span>
              {t('updated')}{' '}
              {new Intl.DateTimeFormat(locale, {
                dateStyle: 'medium',
                timeZone: 'UTC',
              }).format(new Date(post.updatedAt))}
            </span>
          )}
        </div>
        <TranslationNotice
          post={post}
          notice={t('aiTranslation')}
          label={t('readOriginal')}
        />
        {post.sample && <p className="notice">{t('sample')}</p>}
        {post.language !== locale && (
          <p className="notice" lang={locale}>
            {t('fallback')}
          </p>
        )}
      </header>
      {post.cover && <ContentImage image={post.cover} />}
      <div className="article-grid">
        <div lang={post.language}>
          <Markdown body={post.body} />
        </div>
        <TableOfContents body={post.body} />
      </div>
      <div className="article-end">
        <a
          className="text-link"
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${env.NEXT_PUBLIC_SITE_URL}/${locale}/blog/${post.slug}`)}`}
        >
          {t('share')}
        </a>
        <div className="post-pagination">
          {posts[index + 1] && (
            <Link href={`/blog/${posts[index + 1].slug}`}>
              {t('previous')}: {posts[index + 1].title}
            </Link>
          )}
          {posts[index - 1] && (
            <Link href={`/blog/${posts[index - 1].slug}`}>
              {t('next')}: {posts[index - 1].title}
            </Link>
          )}
        </div>
        {related.length > 0 && (
          <div>
            <h2>{t('related')}</h2>
            {related.map((item) => (
              <p key={item._id}>
                <Link className="text-link" href={`/blog/${item.slug}`}>
                  {item.title}
                </Link>
              </p>
            ))}
          </div>
        )}
        <div className="article-subscribe">
          <h2>Build Notes.</h2>
          <NewsletterForm />
        </div>
      </div>
    </article>
  );
}

export const revalidate = 3600;
export async function generateStaticParams() {
  return getStaticContentParams('post');
}
