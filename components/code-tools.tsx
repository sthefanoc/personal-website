'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
export function CodeTools({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = useTranslations('common');
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cleanups: (() => void)[] = [];
    root
      .querySelectorAll('figure[data-rehype-pretty-code-figure]')
      .forEach((figure) => {
        const code = figure.querySelector('code');
        if (!code) return;
        const button = document.createElement('button');
        button.className = 'copy-code';
        button.type = 'button';
        button.textContent = t('copy');
        const status = document.createElement('span');
        status.className = 'sr-only';
        status.setAttribute('aria-live', 'polite');
        let timer: ReturnType<typeof setTimeout>;
        const copy = async () => {
          try {
            const lines = code.querySelectorAll('[data-line]');
            await navigator.clipboard.writeText(
              lines.length
                ? Array.from(lines)
                    .map((l) => l.textContent)
                    .join('\n')
                : code.textContent || '',
            );
            button.textContent = t('copied');
            status.textContent = t('copied');
            timer = setTimeout(() => {
              button.textContent = t('copy');
              status.textContent = '';
            }, 2000);
          } catch {
            status.textContent = t('copyError');
          }
        };
        button.addEventListener('click', copy);
        figure.append(button, status);
        cleanups.push(() => {
          clearTimeout(timer);
          button.removeEventListener('click', copy);
          button.remove();
          status.remove();
        });
      });
    return () => cleanups.forEach((f) => f());
  }, [t]);
  return <div ref={ref}>{children}</div>;
}
