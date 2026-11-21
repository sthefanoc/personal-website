import { getTranslations } from 'next-intl/server';
import { renderMarkdown } from '@/lib/markdown';
export async function TableOfContents({ body }: { body: string }) {
  const t = await getTranslations('common');
  const html = await renderMarkdown(body);
  const headings = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map(
    (match) => ({
      id: match[1],
      text: match[2]
        .replace(/<[^>]*>/g, '')
        .replaceAll('&amp;', '&')
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>'),
    }),
  );
  if (headings.length < 3) return null;
  return (
    <nav className="toc" aria-label={t('contents')}>
      <p className="eyebrow">{t('contents')}</p>
      {headings.map((h) => (
        <a key={h.id} href={`#${h.id}`}>
          {h.text}
        </a>
      ))}
    </nav>
  );
}
