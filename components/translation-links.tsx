import { routing } from '@/lib/i18n/routing';
import type { Content } from '@/lib/content-types';
export function TranslationLinks({
  item,
  section,
}: {
  item: Content;
  section: 'blog' | 'projects';
}) {
  return (
    <div hidden>
      {routing.locales.map((locale) => (
        <a
          key={locale}
          data-translation={locale}
          href={`/${locale}/${section}/${item.translations?.find((t) => t.language === locale)?.slug || item.slug}`}
        >
          {locale}
        </a>
      ))}
    </div>
  );
}
