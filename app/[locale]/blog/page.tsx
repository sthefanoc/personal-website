import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContents } from '@/lib/sanity/data';
import { PageIntro } from '@/components/page-intro';
import { PostCard } from '@/components/content-cards';
import { ContentFilter } from '@/components/content-filter';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blog' });
  return pageMetadata(locale, '/blog', t('title'), t('intro'));
}
export default async function Blog({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('blog');
  const posts = await getContents('post', locale);
  return (
    <div className="container page-space narrow">
      <PageIntro eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <ContentFilter
        kind="posts"
        entries={posts.map((item) => ({
          id: item._id,
          title: item.title,
          summary: item.summary,
          tags: item.tags,
          node: <PostCard item={item} />,
        }))}
      />
    </div>
  );
}
