import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { getContents, getTestimonials, getSettings } from '@/lib/data';
import { ProjectCard, PostCard } from '@/components/content-cards';
import { Reveal } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { currentTools } from '@/lib/content';
import { pageMetadata, JsonLd } from '@/lib/seo';
import { env } from '@/lib/env';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return pageMetadata(locale, '', t('job'), t('intro'));
}
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const projects = getContents('project', locale);
  const featured = projects.filter((project) => project.featured).slice(0, 2);
  const nav = await getTranslations('nav');
  const posts = getContents('post', locale);
  const testimonials = getTestimonials(locale);
  const settings = getSettings();
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Sthefano Carvalho',
          url: env.NEXT_PUBLIC_SITE_URL,
          jobTitle: 'Full stack developer',
          worksFor: { '@type': 'Organization', name: 'Unwrapit' },
          sameAs: [
            'https://github.com/sthefanoc',
            'https://www.linkedin.com/in/sthefanocarvalho/',
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Sthefano Carvalho',
          url: env.NEXT_PUBLIC_SITE_URL,
        }}
      />
      <section className="hero container">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              {t('eyebrow')}
            </p>
            <h1>
              {t('title')}
              <br />
              <span>{t('titleAccent')}</span>
            </h1>
            <p className="hero-intro">{settings?.shortBio || t('intro')}</p>
            <div className="hero-buttons">
              <Button asChild>
                <Link href="/projects">{t('work')}</Link>
              </Button>
              <Link className="text-link" href="/resume">
                {nav('resume')}
              </Link>
              <Link className="text-link" href="/contact">
                {nav('contact')}
              </Link>
            </div>
            <div className="current-role">
              <span className="status-dot" />
              <span>
                {t('current')}
                <small>{t('since')}</small>
              </span>
            </div>
          </Reveal>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit-grid" />
          <span className="orbit-label label-top">{t('context')}</span>
          <span className="orbit-label label-right">{t('craft')}</span>
          <span className="orbit-label label-bottom">{t('curiosity')}</span>
          <div className="hero-symbol">
            s<span>c</span>
            <b>.</b>
          </div>
          <div className="orbit-node node-one" />
          <div className="orbit-node node-two" />
          <div className="visual-coordinate">23°33′ S · 46°38′ W</div>
        </div>
        <div className="hero-bottom">
          <span>{t('location')}</span>
          <span>
            React <i /> TypeScript <i /> Django
          </span>
        </div>
      </section>
      {featured.length > 0 && (
        <section className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('selected')}</p>
              <h2>{t('selectedIntro')}</h2>
            </div>
            <Link className="text-link" href="/projects">
              {t('allProjects')}
            </Link>
          </div>
          <div className="projects-grid">
            {featured.map((item) => (
              <Reveal key={item._id}>
                <ProjectCard item={item} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
      <section className="approach-section">
        <Reveal className="container approach-grid">
          <div className="approach-art" aria-hidden="true">
            <span>{'{'} </span>
            <i>
              {t('understand')}
              <br />
              {t('build')}
              <br />
              {t('learn')}
            </i>
            <span> {'}'}</span>
          </div>
          <div>
            <p className="eyebrow">{nav('engineering')}</p>
            <h2>{t('approach')}</h2>
            <p>{t('approachBody')}</p>
            <Link className="text-link" href="/about">
              {t('approachLink')}
            </Link>
          </div>
        </Reveal>
      </section>
      {posts.length > 0 && (
        <section className="section container writing-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('writing')}</p>
              <h2>{t('writingIntro')}</h2>
            </div>
            <Link className="text-link" href="/blog">
              {t('allPosts')}
            </Link>
          </div>
          <div>
            {posts.slice(0, 3).map((item) => (
              <PostCard key={item._id} item={item} />
            ))}
          </div>
        </section>
      )}
      {currentTools.length > 0 && (
        <section className="container tools-section">
          <div>
            <p className="eyebrow">{t('tools')}</p>
            <p>{t('toolsBody')}</p>
          </div>
          <div className="tool-pills">
            {currentTools.map((tool) => (
              <Link
                key={tool}
                href={`/technologies/${tool.toLowerCase().replaceAll('.', '').replaceAll(' ', '-')}`}
              >
                {tool}
              </Link>
            ))}
          </div>
        </section>
      )}
      {testimonials.length > 0 && (
        <section className="section container">
          {testimonials.map((item) => (
            <blockquote key={item._id} className="testimonial">
              <p>{item.quote}</p>
              <cite>
                {item.name} · {item.role}, {item.company}
              </cite>
            </blockquote>
          ))}
        </section>
      )}
    </>
  );
}
