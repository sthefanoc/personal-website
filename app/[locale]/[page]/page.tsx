import { SitePage } from '@/components/site-page';
import { sitePages, isSitePage, siteSlugs } from '@/lib/site-pages';
import { hasLocale } from 'next-intl';
import { routing } from '@/lib/i18n/routing';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/lib/data';
import { Markdown } from '@/components/markdown';
import { PageIntro } from '@/components/page-intro';
import { pageMetadata } from '@/lib/seo';
type Props = { params: Promise<{ locale: string; page: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale, page } = await params;
  if (hasLocale(routing.locales, locale) && isSitePage(page)) {
    const [title, first] = sitePages[locale][page];
    return pageMetadata(
      locale,
      '/' + page,
      title,
      typeof first === 'string' ? first : first[1],
    );
  }
  if (!['now', 'uses'].includes(page)) return {};
  const t = await getTranslations({ locale, namespace: 'pages' });
  return pageMetadata(
    locale,
    `/${page}`,
    t(page === 'now' ? 'nowTitle' : 'usesTitle'),
    t(page === 'now' ? 'nowBody' : 'usesBody'),
  );
}
export default async function SimplePage({ params }: Props) {
  const { locale, page } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  if (isSitePage(page)) return <SitePage locale={locale} page={page} />;
  if (!['now', 'uses'].includes(page)) notFound();
  const t = await getTranslations('pages');
  const item = getContent('page', page, locale);
  return (
    <div className="container page-space simple-page">
      <PageIntro
        eyebrow={page}
        title={item?.title || t(page === 'now' ? 'nowTitle' : 'usesTitle')}
      />
      {item ? (
        <>
          <Markdown body={item.body} />
          {item.blocks?.map((block) => (
            <section key={block._key}>
              {block.heading && <h2 className="mt-10 mb-5">{block.heading}</h2>}
              {block.body && <Markdown body={block.body} />}
            </section>
          ))}
        </>
      ) : (
        <p>{t(page === 'now' ? 'nowBody' : 'usesBody')}</p>
      )}
    </div>
  );
}

export const revalidate = 3600;
export function generateStaticParams() {
  return ['now', 'uses', ...siteSlugs].map((page) => ({ page }));
}
