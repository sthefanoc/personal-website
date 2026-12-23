import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('résumé download and print view share the reviewed job list', async ({
  page,
}) => {
  await page.goto('/en/resume');
  const download = page.waitForEvent('download');
  await page.locator('a[download]').click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('sthefano-carvalho-en.txt');
  const text = await readFile(await file.path(), 'utf8');
  expect(text).toContain('Unwrapit');
  expect(text).not.toMatch(/need(s)? review/i);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.header')).toBeHidden();
  await expect(page.locator('.footer')).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Unwrapit' })).toBeVisible();
});
