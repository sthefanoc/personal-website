import { expect, test } from '@playwright/test';
import { routing } from '../../lib/i18n/routing';

test('sitemap, SEO metadata and local links agree across locales', async ({
  page,
  request,
}) => {
  test.setTimeout(90_000);
  const response = await request.get('/sitemap.xml');
  expect(response.ok()).toBe(true);
  const entries = await page.evaluate(
    (xml) => {
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      return Array.from(doc.querySelectorAll('url'), (element) => ({
        url: element.querySelector('loc')!.textContent!,
        languages: Object.fromEntries(
          Array.from(element.getElementsByTagNameNS('*', 'link'), (link) => [
            link.getAttribute('hreflang')!,
            link.getAttribute('href')!,
          ]),
        ),
      }));
    },
    await response.text(),
  );
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://sthefanoc.com';
  const sitemap = new Map(entries.map((entry) => [entry.url, entry.languages]));
  expect(sitemap.size).toBe(entries.length);
  for (const locale of routing.locales)
    expect(sitemap.has(`${origin}/${locale}`)).toBe(true);

  const links = new Set<string>();
  for (const { url, languages } of entries) {
    const { pathname, origin: entryOrigin } = new URL(url);
    expect(entryOrigin).toBe(origin);
    const locale = pathname.split('/')[1];
    expect(languages[locale]).toBe(url);
    for (const language of routing.locales) {
      expect(sitemap.get(languages[language])?.[locale], url).toBe(url);
    }

    const result = await request.get(pathname, { maxRedirects: 0 });
    expect(result.status(), url).toBe(200);
    // Parse the actual server response without running page scripts or prefetches.
    const meta = await page.evaluate(
      (html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return {
          lang: doc.documentElement.lang,
          title: doc.title,
          description: doc
            .querySelector('meta[name="description"]')
            ?.getAttribute('content'),
          canonical: doc
            .querySelector('link[rel="canonical"]')
            ?.getAttribute('href'),
          robots:
            doc.querySelector('meta[name="robots"]')?.getAttribute('content') ||
            '',
          languages: Object.fromEntries(
            Array.from(doc.querySelectorAll('link[hreflang]'), (link) => [
              link.getAttribute('hreflang')!,
              link.getAttribute('href'),
            ]),
          ),
          schemas: Array.from(
            doc.querySelectorAll('script[type="application/ld+json"]'),
            (script) => JSON.parse(script.textContent!),
          ),
          links: Array.from(doc.querySelectorAll('a[href]'), (link) =>
            link.getAttribute('href')!,
          ),
        };
      },
      await result.text(),
    );
    expect(meta.lang, url).toBe(locale);
    expect(meta.title, url).toMatch(/\S/);
    expect(meta.description, url).toMatch(/\S/);
    expect(meta.canonical, url).toBe(url);
    expect(meta.robots, url).not.toMatch(/noindex/i);
    expect(meta.languages, url).toEqual({
      ...languages,
      'x-default': languages[routing.defaultLocale],
    });
    for (const schema of meta.schemas) {
      expect(schema['@context'], url).toBe('https://schema.org');
      expect(schema['@type'], url).toBeTruthy();
    }
    if (pathname === `/${locale}`)
      expect(meta.schemas.map((schema) => schema['@type'])).toEqual(
        expect.arrayContaining(['WebSite', 'Person']),
      );
    for (const href of meta.links) {
      const link = new URL(href, url);
      if (link.origin === origin && !sitemap.has(link.origin + link.pathname))
        links.add(link.pathname + link.search);
    }
  }
  for (const link of links) {
    const response = await request.get(link, { maxRedirects: 0 });
    expect(response.status(), link).toBe(200);
  }
});
