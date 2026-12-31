import type { Locale } from '@/lib/i18n/routing';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { getExperiences, getSettings, getQualifications } from '@/lib/data';
import { PageIntro } from '@/components/page-intro';
import { Markdown } from '@/components/markdown';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return pageMetadata(locale, '/about', t('title'), t('intro'));
}
export default async function About({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const c = await getTranslations('common');
  const nav = await getTranslations('nav');
  const home = await getTranslations('home');
  const experience = getExperiences(locale);
  const settings = getSettings();
  const qualifications = getQualifications(locale);
  const cv =
    settings?.cv?.find((c) => c.language === locale) ||
    settings?.cv?.find((c) => c.language === 'en');
  return (
    <div className="container page-space">
      <PageIntro eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <div className="about-grid">
        <section>
          <h2>{t('story')}</h2>
          <p>{t('storyBody')}</p>
        </section>
        <aside className="about-aside">
          <p className="eyebrow">{home('location')}</p>
          <p>React · TypeScript · Django</p>
          <p>Cursor · Codex · Claude · Webflow</p>
          {cv ? (
            <a className="text-link" href={cv.url} download>
              {c('download')}
            </a>
          ) : (
            <Link href="/resume" className="text-link">
              {nav('resume')}
            </Link>
          )}
        </aside>
      </div>
      {experience.length > 0 && (
        <>
          {' '}
          <h2>{t('experience')}</h2>
          <ol className="timeline">
            {experience.map((item) => (
              <li key={item._id}>
                <time dateTime={item.startDate}>
                  {new Intl.DateTimeFormat(locale, {
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'UTC',
                  }).format(new Date(item.startDate))}{' '}
                  —{' '}
                  {item.endDate
                    ? new Intl.DateTimeFormat(locale, {
                        month: 'short',
                        year: 'numeric',
                        timeZone: 'UTC',
                      }).format(new Date(item.endDate))
                    : c('present')}
                </time>
                <div>
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  {item.description && <Markdown body={item.description} />}
                  {item.technologies && <p>{item.technologies.join(' · ')}</p>}
                  {!!item.achievements?.length && (
                    <ul>
                      {item.achievements!.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  )}
                  {item.peopleManaged !== undefined && (
                    <p>{item.peopleManaged} direct reports</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
      <section>
        <p className="eyebrow">{t('leadership')}</p>
        <h2 className="mt-4">{t('leadIntro')}</h2>
        <div className="principles">
          {[1, 2, 3].map((n) => (
            <div key={n}>
              <h3>{t(`principle${n}` as 'principle1')}</h3>
              <p>{t(`principle${n}Body` as 'principle1Body')}</p>
            </div>
          ))}
        </div>
      </section>
      {qualifications.length > 0 && (
        <section className="education">
          <h2>{t('education')}</h2>
          {qualifications.map((item) => (
            <div key={item._id}>
              <h3>
                {item.title} · {item.institution}
              </h3>
              <p>{item.period}</p>
              {item.description && <Markdown body={item.description} />}
              {item.url && (
                <a className="text-link" href={item.url}>
                  {item.institution}
                </a>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
