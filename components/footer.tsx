import { getLocale, getTranslations } from 'next-intl/server';
import { Code2, Link2 } from 'lucide-react';
import { Link } from '@/lib/i18n/navigation';
import { NewsletterForm } from './forms';
import { secondaryPages } from './navigation';
export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  return (
    <footer className="footer container">
      <div className="footer-news">
        <div>
          <span className="eyebrow">BUILD NOTES</span>
          <h2>{t('newsletter')}</h2>
          <p>{t('newsletterBody')}</p>
        </div>
        <NewsletterForm compact />
      </div>
      <div className="footer-links">
        <div>
          <Link href="/" className="footer-name">
            sthefano<span>carvalho.</span>
          </Link>
          <p>{t('note')}</p>
        </div>
        <nav aria-label={nav('secondary')}>
          {secondaryPages.map((path) => (
            <Link key={path} href={`/${path}`}>
              {nav(path)}
            </Link>
          ))}
          <a href={`/${locale}/rss.xml`}>RSS</a>
        </nav>
        <div className="socials">
          <a href="https://github.com/sthefanoc" aria-label="GitHub">
            <Code2 size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/sthefanocarvalho/"
            aria-label="LinkedIn"
          >
            <Link2 size={19} />
          </a>
          <a href="https://x.com/Sthefano_C" aria-label="X">
            𝕏
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{t('copyright', { year: new Date().getFullYear() })}</span>
        <span>São Paulo · UTC−3</span>
      </div>
    </footer>
  );
}
