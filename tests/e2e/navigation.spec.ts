import { test, expect } from '@playwright/test';

test('keyboard navigation filters pages and preserves the locale', async ({
  page,
}) => {
  await page.goto('/pt');
  const trigger = page.getByRole('button', { name: 'Abrir navegação' });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  const search = dialog.getByRole('searchbox');
  await expect(search).toBeFocused();
  await search.fill('curriculo');
  await expect(dialog.getByRole('link')).toHaveAttribute('href', '/pt/resume');
  await search.fill('xxx');
  await expect(dialog.getByRole('status')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Control+k');
  await expect(search).toHaveValue('');
  await search.fill('artigos');
  await page.keyboard.press('ArrowDown');
  await expect(dialog.getByRole('link', { name: 'Artigos' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/pt/blog');
  await expect(dialog).not.toBeVisible();
});

for (const locale of ['en', 'es', 'pt', 'fr']) {
  test(`mobile navigation and footer links in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 720 });
    await page.goto('/' + locale);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator('.hero-buttons a')).toHaveCount(3);
    await expect(
      page.locator('.footer-links a[href$="/rss.xml"]'),
    ).toHaveAttribute('href', `/${locale}/rss.xml`);
    await page.locator('.menu-trigger').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('a[href$="/privacy"]')).toHaveAttribute(
      'href',
      `/${locale}/privacy`,
    );
    await dialog.getByRole('searchbox').press('ArrowUp');
    await expect(dialog.locator('a[href$="/privacy"]')).toBeFocused();
  });
}
