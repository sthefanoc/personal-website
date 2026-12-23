import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';
import { sitePages } from '@/lib/site-pages';
import { getExperiences } from '@/lib/data';
import { PageIntro } from './page-intro';
import { PrintButton } from './print-button';
import './site-page.css';

export async function SitePage({
  locale,
  page,
}: {
  locale: Locale;
  page: keyof typeof sitePages.en;
}) {
  const copy = sitePages[locale];
  const email = 'sthefano@masteradin.com';
  const contact = (
    <a className="text-link" href={`mailto:${email}`}>
      {email}
    </a>
  );
  const t = await getTranslations('common');
  if (page === 'resume') {
    const [title, summary, print] = copy.resume;
    const date = new Intl.DateTimeFormat(locale, {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
    const jobs = getExperiences()
      .filter((job) => !job.needsReview)
      .map((job) => ({
        company: job.company,
        period:
          date.format(new Date(job.startDate)) +
          ' – ' +
          (job.endDate ? date.format(new Date(job.endDate)) : t('present')),
        role: job.role,
        stack: job.technologies?.join(' · '),
      }));
    const text = [
      'Sthefano Carvalho',
      email,
      summary,
      ...jobs.map((j) => [j.company, j.period, j.role, j.stack].join('\n')),
    ].join('\n\n');
    return (
      <article className="container page-space simple-page resume-page">
        <PageIntro eyebrow={title} title="Sthefano Carvalho" intro={summary} />
        {contact}
        {jobs.map((j) => (
          <section className="my-10" key={j.company + j.period}>
            <p className="eyebrow">{j.period}</p>
            <h2 className="my-3">{j.company}</h2>
            <p>{j.role}</p>
            <p>{j.stack}</p>
          </section>
        ))}
        <div className="flex flex-wrap items-center gap-6 print:hidden">
          <PrintButton label={print} />
          <a
            className="text-link"
            download={`sthefano-carvalho-${locale}.txt`}
            href={'data:text/plain;charset=utf-8,' + encodeURIComponent(text)}
          >
            {t('download')} (.txt)
          </a>
        </div>
      </article>
    );
  }
  const [title, ...sections] = copy[page];
  const nav = await getTranslations('nav');
  return (
    <article className="container page-space simple-page">
      <PageIntro eyebrow="Sthefano Carvalho" title={title} />
      {sections.map(([heading, body]) => (
        <section className="my-10" key={heading}>
          <h2 className="mb-4">{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      {page === 'privacy' ? (
        contact
      ) : (
        <Link
          className="text-link"
          href={page === 'engineering' ? '/blog' : '/engineering'}
        >
          {page === 'engineering' ? nav('blog') : copy.engineering[0]} →
        </Link>
      )}
    </article>
  );
}
