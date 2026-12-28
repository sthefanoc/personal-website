import { hasLocale, NextIntlClientProvider } from 'next-intl';
import {
  setRequestLocale,
  getMessages,
  getTranslations,
} from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { routing } from '@/lib/i18n/routing';
import { Providers } from '@/components/providers';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { env } from '@/lib/env';
const sans = Geist({ subsets: ['latin'], variable: '--font-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });
export const metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: 'Sthefano Carvalho — Developer',
    template: '%s · Sthefano Carvalho',
  },
  description:
    'Full stack developer at Unwrapit. Engineering with a background in business, growth, and data.',
};
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations('common');
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <a className="skip-link" href="#main">
              {t('skip')}
            </a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            {process.env.VERCEL_ENV === 'production' && <Analytics />}
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
