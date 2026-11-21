import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
export default async function NotFound() {
  const t = await getTranslations('common');
  return (
    <div className="container page-space">
      <p className="eyebrow">404</p>
      <h1 className="text-4xl mt-6 mb-6">{t('notFound')}</h1>
      <p>{t('notFoundBody')}</p>
      <Link className="button button-primary mt-8" href="/">
        {t('home')}
      </Link>
    </div>
  );
}
