import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContents } from '@/lib/sanity/data';
import { PostCard } from '@/components/content-cards';
import { PageIntro } from '@/components/page-intro';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tag: string }>;
}) {
  const { locale, tag } = await params;
  return pageMetadata(
    locale,
    `/blog/tag/${encodeURIComponent(tag)}`,
    tag,
    `Articles tagged ${tag}`,
  );
}
export default async function Tag({
  params,
}: {
  params: Promise<{ locale: string; tag: string }>;
}) {
  const { locale, tag } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('common');
  const posts = (await getContents('post', locale)).filter((p) =>
    p.tags.includes(decodeURIComponent(tag)),
  );
  return (
    <div className="container page-space narrow">
      <PageIntro eyebrow="THE NOTEBOOK" title={decodeURIComponent(tag)} />
      {posts.map((p) => (
        <PostCard key={p._id} item={p} />
      ))}
      {!posts.length && <p>{t('noResults')}</p>}
    </div>
  );
}
