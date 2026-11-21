import { getContents } from '@/lib/sanity/data';
import { escapeXml } from '@/lib/markdown';
import { env } from '@/lib/env';
import { routing } from '@/lib/i18n/routing';
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as 'en'))
    return new Response('Not found', { status: 404 });
  const posts = (await getContents('post', locale)).filter(
    (p) => !p.sample && !p.seo?.noindex,
  );
  const base = env.NEXT_PUBLIC_SITE_URL;
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Build Notes · Sthefano Carvalho</title><link>${base}/${locale}/blog</link><description>Engineering, business, and building things.</description><language>${locale}</language>${posts.map((p) => `<item><title>${escapeXml(p.title)}</title><link>${base}/${locale}/blog/${escapeXml(p.slug)}</link><guid>${base}/${locale}/blog/${escapeXml(p.slug)}</guid><description>${escapeXml(p.summary)}</description><pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate></item>`).join('')}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
}
