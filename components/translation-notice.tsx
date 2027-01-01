import type { Content } from '@/lib/content-types';

export function TranslationNotice({
  post,
  notice,
  label,
}: {
  post: Pick<Content, 'translationMethod' | 'language' | 'translations'>;
  notice: string;
  label: string;
}) {
  if (post.language === 'en' || post.translationMethod !== 'ai') return null;
  const original = post.translations?.find((item) => item.language === 'en');
  return (
    <p className="notice">
      {notice}{' '}
      {original && (
        <a href={`/en/blog/${original.slug}`} hrefLang="en">
          {label}
        </a>
      )}
    </p>
  );
}
