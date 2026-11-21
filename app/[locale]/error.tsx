'use client';
import { useTranslations } from 'next-intl';
export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const t = useTranslations('common');
  return (
    <div className="container page-space">
      <h1 className="text-4xl mb-6">{t('error')}</h1>
      <button className="button button-primary" onClick={reset}>
        {t('retry')}
      </button>
    </div>
  );
}
