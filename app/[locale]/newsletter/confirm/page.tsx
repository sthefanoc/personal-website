import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { newsletterProvider } from '@/lib/newsletter';
import { redis, tokenHash } from '@/lib/security';
import { Link } from '@/lib/i18n/navigation';
export const metadata = {
  title: 'Confirm Build Notes',
  robots: { index: false, follow: false },
};
export default async function Confirm({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string; status?: string }>;
}) {
  const { locale } = await params;
  const { token, status } = await searchParams;
  const t = await getTranslations({
    locale: locale as 'en',
    namespace: 'newsletter',
  });
  const valid = typeof token === 'string' && /^[a-f0-9]{64}$/.test(token);
  async function confirm() {
    'use server';
    if (!valid) return;
    const db = redis();
    const key = `newsletter:pending:${tokenHash(token!)}`;
    const lock = await db.set(`${key}:lock`, '1', { nx: true, ex: 30 });
    if (!lock) redirect(`/${locale}/newsletter/confirm?status=invalid`);
    let success = false;
    try {
      const pending = await db.get<{ email: string; locale: string }>(key);
      if (pending) {
        await newsletterProvider.subscribe(pending.email, pending.locale);
        await db.del(key);
        success = true;
      }
    } finally {
      await db.del(`${key}:lock`);
    }
    redirect(
      `/${locale}/newsletter/confirm?status=${success ? 'confirmed' : 'invalid'}`,
    );
  }
  return (
    <div className="container newsletter-page">
      <p className="eyebrow">BUILD NOTES</p>
      <h1 className="text-4xl mt-5 mb-6">
        {status === 'confirmed' ? t('title') : t('confirmTitle')}
      </h1>
      {status ? (
        <p>{t(status === 'confirmed' ? 'confirmed' : 'invalid')}</p>
      ) : valid ? (
        <form action={confirm}>
          <button className="button button-primary" type="submit">
            {t('subscribe')}
          </button>
        </form>
      ) : (
        <p>{t('invalid')}</p>
      )}
      <Link className="text-link mt-8" href="/newsletter">
        Build Notes
      </Link>
    </div>
  );
}
