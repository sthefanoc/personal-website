import { getTranslations, setRequestLocale } from 'next-intl/server';
import { NewsletterForm } from '@/components/forms';
import { PageIntro } from '@/components/page-intro';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'newsletter' });
  return pageMetadata(locale, '/newsletter', t('title'), t('intro'));
}
export default async function Newsletter({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('newsletter');
  return (
    <div className="container newsletter-page">
      <div className="newsletter-symbol" aria-hidden="true">
        [ bn. ]
      </div>
      <PageIntro eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <NewsletterForm />
    </div>
  );
}
