import type { Metadata } from 'next';
import { env } from './env';
import { routing } from './i18n/routing';
export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
  translations?: { language: string; slug: string }[],
  noindex = false,
): Metadata {
  const prefix = path.startsWith('/blog/')
    ? '/blog/'
    : path.startsWith('/projects/')
      ? '/projects/'
      : null;
  const localized = (lang: string) =>
    prefix && translations?.length
      ? prefix +
        (translations.find((t) => t.language === lang)?.slug ||
          translations.find((t) => t.language === 'en')?.slug ||
          path.split('/').pop())
      : path;
  const url = `${env.NEXT_PUBLIC_SITE_URL}/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [
            l,
            `${env.NEXT_PUBLIC_SITE_URL}/${l}${localized(l)}`,
          ]),
        ),
        'x-default': `${env.NEXT_PUBLIC_SITE_URL}/en${localized('en')}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale,
      siteName: 'Sthefano Carvalho',
      images: [
        {
          url: `/${locale}/og?title=${encodeURIComponent(title)}`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\u003c'),
      }}
    />
  );
}
