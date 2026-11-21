'use client';
import { useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
export function ContentFilter({
  entries,
  kind,
}: {
  entries: {
    id: string;
    title: string;
    summary: string;
    tags: string[];
    node: ReactNode;
  }[];
  kind: 'posts' | 'projects';
}) {
  const t = useTranslations('common');
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState('');
  const [limit, setLimit] = useState(6);
  const tags = [...new Set(entries.flatMap((e) => e.tags))];
  const filtered = entries.filter(
    (e) =>
      (!tag || e.tags.includes(tag)) &&
      `${e.title} ${e.summary}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="filters">
        {kind === 'posts' && (
          <input
            type="search"
            aria-label={t('search')}
            placeholder={t('search')}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setLimit(6);
            }}
          />
        )}
        <div className="filter-tags">
          <button
            aria-pressed={!tag}
            onClick={() => {
              setTag('');
              setLimit(6);
            }}
          >
            {t('all')}
          </button>
          {tags.map((item) => (
            <button
              key={item}
              aria-pressed={tag === item}
              onClick={() => {
                setTag(item);
                setLimit(6);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className={kind === 'projects' ? 'projects-grid' : 'post-list'}>
        {filtered.slice(0, limit).map((e) => (
          <div key={e.id}>{e.node}</div>
        ))}
      </div>
      {!filtered.length && (
        <p role="status" className="empty-state">
          {t('noResults')}
        </p>
      )}
      {filtered.length > limit && (
        <button
          className="button button-outline load-more"
          onClick={() => setLimit((n) => n + 6)}
        >
          {t('next')}
        </button>
      )}
    </>
  );
}
