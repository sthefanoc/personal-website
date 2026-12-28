'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, Search, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { Link, usePathname, useRouter } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';
import { primaryPages, allPages } from './navigation';
import { routing } from '@/lib/i18n/routing';

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const results = useRef<HTMLElement>(null);
  const matches = allPages.filter((key) =>
    normalize(t(key)).includes(normalize(query.trim())),
  );

  function toggleMenu(next: boolean) {
    setOpen(next);
    setQuery('');
  }

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k' &&
        !event.altKey &&
        !event.shiftKey &&
        !event.repeat &&
        !event.defaultPrevented &&
        !event.isComposing
      ) {
        event.preventDefault();
        toggleMenu(!open);
      }
    }
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [open]);

  function changeLocale(value: Locale) {
    const translation = document.querySelector<HTMLAnchorElement>(
      `a[data-translation="${value}"]`,
    );
    if (translation) {
      window.location.assign(translation.href);
      return;
    }
    router.replace(pathname, { locale: value });
  }
  return (
    <header className="header">
      <div className="container header-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label={`Sthefano Carvalho · ${t('home')}`}
        >
          <span className="monogram" aria-hidden="true">
            sc<span>.</span>
          </span>
          <span className="wordmark-name">
            sthefano <span>carvalho</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label={t('main')}>
          {primaryPages.map((key) => (
            <Link
              key={key}
              href={`/${key}`}
              aria-current={pathname === `/${key}` ? 'page' : undefined}
            >
              {t(key)}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="select-control">
            <Globe size={15} />
            <select
              aria-label={t('language')}
              value={locale}
              onChange={(e) => changeLocale(e.target.value as Locale)}
            >
              {routing.locales.map((l) => (
                <option key={l} value={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
            <ChevronDown size={12} />
          </div>
          <div className="select-control theme-select">
            <Moon size={16} className="moon" />
            <Sun size={16} className="sun" />
            <select
              aria-label={t('theme')}
              defaultValue=""
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="" disabled>
                {t('theme')}
              </option>
              {(['dark', 'light', 'system'] as const).map((theme) => (
                <option key={theme} value={theme}>
                  {t(theme)}
                </option>
              ))}
            </select>
          </div>
          <Link className="contact-nav" href="/contact">
            {t('contact')}
          </Link>
          <Dialog.Root open={open} onOpenChange={toggleMenu}>
            <Dialog.Trigger
              className="icon-button menu-trigger"
              aria-keyshortcuts="Control+K Meta+K"
              title={`${t('menu')} (Ctrl/⌘ K)`}
              aria-label={t('menu')}
            >
              <Menu size={21} className="mobile-toggle" />
              <Search size={18} className="desktop-search" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay" />
              <Dialog.Content
                className="mobile-menu"
                onKeyDown={(event) => {
                  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
                  const links = Array.from(
                    results.current?.querySelectorAll('a') ?? [],
                  );
                  if (!links.length) return;
                  event.preventDefault();
                  const index = links.findIndex(
                    (link) => link === document.activeElement,
                  );
                  const next =
                    event.key === 'ArrowDown'
                      ? (index + 1) % links.length
                      : index <= 0
                        ? links.length - 1
                        : index - 1;
                  links[next].focus();
                }}
              >
                <Dialog.Title className="sr-only">{t('menu')}</Dialog.Title>
                <Dialog.Description className="sr-only">
                  {t('shortcutHelp')}
                </Dialog.Description>
                <input
                  type="search"
                  value={query}
                  className="menu-search"
                  placeholder={t('search')}
                  aria-label={t('search')}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.nativeEvent.isComposing)
                      results.current?.querySelector('a')?.click();
                  }}
                />
                <Dialog.Close
                  className="icon-button menu-close"
                  aria-label={t('close')}
                >
                  <X />
                </Dialog.Close>
                <nav aria-label={t('main')} ref={results}>
                  {matches.map((key) => (
                    <Link
                      key={key}
                      href={key === 'home' ? '/' : `/${key}`}
                      onClick={() => toggleMenu(false)}
                    >
                      {t(key)}
                    </Link>
                  ))}
                </nav>
                {!matches.length && <p role="status">{t('empty')}</p>}
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
