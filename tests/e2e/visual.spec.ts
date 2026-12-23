import { test, expect } from '@playwright/test';
// Baselines use Linux font rasterization, matching the CI runner.
test.skip(process.platform !== 'linux', 'Visual baselines use Linux Chromium');

for (const theme of ['dark', 'light']) {
  for (const width of [390, 1280]) {
    test(`contact layout in ${theme} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(
        (value) => localStorage.setItem('theme', value),
        theme,
      );
      await page.goto('/en/contact');
      await expect(page.locator('html')).toHaveClass(new RegExp(theme));
      await page.addStyleTag({
        content: '* { text-rendering: geometricPrecision; }',
      });
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('.contact-grid')).toHaveScreenshot(
        `contact-${theme}-${width}.png`,
        { animations: 'disabled', maxDiffPixelRatio: 0.025 },
      );
    });
  }
}
