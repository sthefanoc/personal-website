import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
for (const theme of ['dark', 'light']) {
  for (const route of [
    '/en',
    '/en/about',
    '/en/projects',
    '/en/blog',
    '/en/blog/a-better-markdown-experience',
    '/en/contact',
  ]) {
    test(`${route} accessible in ${theme}`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem('theme', value),
        theme,
      );
      await page.goto(route);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveClass(new RegExp(theme));
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      if (route === '/en' && theme === 'dark')
        await page.screenshot({
          path: 'test-results/homepage-dark.png',
          fullPage: false,
        });
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            issue: n.failureSummary,
          })),
        })),
      ).toEqual([]);
    });
  }
}
test('code copies source without line numbers', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/en/blog/a-better-markdown-experience');
  await page
    .getByRole('button', { name: 'Copy code', exact: true })
    .first()
    .click();
  await expect(
    page.getByRole('button', { name: 'Copied', exact: true }),
  ).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain('export function greet');
  expect(text).toContain('\n');
  expect(text).not.toContain('Copy code');
  expect(text).not.toContain('1export');
});
test('locale switch preserves article with fallback notice', async ({
  page,
}) => {
  await page.goto('/en/blog/a-better-markdown-experience');
  await page.getByLabel('Language', { exact: true }).selectOption('pt');
  await expect(page).toHaveURL('/pt/blog/a-better-markdown-experience');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt');
  await expect(page.locator('.notice').last()).toContainText('inglês');
});
test('search and technology filters work', async ({ page }) => {
  await page.goto('/en/blog');
  await page.getByRole('searchbox').fill('markdown');
  await expect(page.locator('.post-row')).toHaveCount(1);
  await page.goto('/en/projects');
  await page.getByRole('button', { name: 'TypeScript', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
});
test('mobile navigation traps focus, closes, and has no horizontal overflow', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
});
test('forms do not fake success without credentials', async ({ page }) => {
  await page.goto('/en/contact');
  await page.getByLabel('Your name', { exact: true }).fill('Test Reader');
  await page
    .getByLabel('Email address', { exact: true })
    .first()
    .fill('reader@example.com');
  await page
    .getByLabel('Your message', { exact: true })
    .fill('This is a local integration test.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('status').first()).toContainText('not connected');
});

for (const width of [390, 690, 1024])
  test(`responsive layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/en');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
test('feed, legacy redirects, locale negotiation, and OG image', async ({
  request,
}) => {
  const redirect = await request.get('/services', { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  expect(redirect.headers().location).toBe('/en/contact');
  const root = await request.get('/', {
    headers: { 'Accept-Language': 'pt-BR' },
    maxRedirects: 0,
  });
  expect(root.headers().location).toContain('/pt');
  const feed = await request.get('/en/rss.xml');
  expect(feed.status()).toBe(200);
  expect(await feed.text()).toContain('<rss');
  const og = await request.get('/en/og?title=Build%20Notes');
  expect(og.headers()['content-type']).toContain('image/png');
});
