import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/forms';
import { PageIntro } from '@/components/page-intro';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return pageMetadata(locale, '/contact', t('title'), t('intro'));
}
export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  return (
    <div className="container page-space contact-grid">
      <div>
        <PageIntro
          eyebrow={t('eyebrow')}
          title={t('title')}
          intro={t('intro')}
        />
        <div className="contact-email">
          <span>{t('email')}</span>
          <a href="mailto:sthefano@masteradin.com">sthefano@masteradin.com</a>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
