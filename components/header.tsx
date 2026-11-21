'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { Link, usePathname, useRouter } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';
export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const nav = [
    ['/projects', 'projects'],
    ['/about', 'about'],
    ['/blog', 'blog'],
  ] as const;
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
        <Link href="/" className="wordmark" aria-label="sc. sthefano carvalho">
          <span className="monogram" aria-hidden="true">
            sc<span>.</span>
          </span>
          <span className="wordmark-name">
            sthefano <span>carvalho</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main">
          {nav.map(([href, key]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname.startsWith(href) ? 'page' : undefined}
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
              {['en', 'pt', 'es', 'fr'].map((l) => (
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
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="icon-button mobile-toggle"
              aria-label={t('menu')}
            >
              <Menu size={21} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay" />
              <Dialog.Content className="mobile-menu">
                <Dialog.Title className="sr-only">{t('menu')}</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Sthefano Carvalho
                </Dialog.Description>
                <Dialog.Close
                  className="icon-button menu-close"
                  aria-label={t('close')}
                >
                  <X />
                </Dialog.Close>
                <nav>
                  {[
                    ...nav,
                    ['/contact', 'contact'] as const,
                    ['/technologies', 'technologies'] as const,
                    ['/newsletter', 'newsletter'] as const,
                  ].map(([href, key]) => (
                    <Link key={href} href={href} onClick={() => setOpen(false)}>
                      {t(key)}
                    </Link>
                  ))}
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
