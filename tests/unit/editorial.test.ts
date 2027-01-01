import { mkdtempSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { editorial } from '../../scripts/editorial.mjs';
import { TranslationNotice } from '../../components/translation-notice';

it('tracks independent stages, dependencies and rework across runs', ({
  onTestFinished,
}) => {
  const dir = mkdtempSync(join(tmpdir(), 'editorial-'));
  onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
  copyFileSync('editorial/briefs.json', join(dir, 'briefs.json'));
  const run = (...args: string[]) => editorial(dir, args);
  expect(run('status')).toHaveLength(100);
  expect(run('next')).toHaveLength(5);
  expect(existsSync(join(dir, 'progress.json'))).toBe(false);
  expect(() => run('start', '49')).toThrow(/dependencies/);
  expect(run('show', '100')).toMatchObject({ id: '100' });
  run('start', '01');
  run('block', '01', 'interview', 'What changed?');
  run('done', '01', 'research', 'Sources');
  run('start', '01');
  expect(run('resume')).toMatchObject([{ blocked: ['interview'], ready: [] }]);
  expect(() => run('done', '01', 'pt', 'Draft')).toThrow(/ready/);
  run('unblock', '01', 'interview');
  for (const stage of [
    'interview',
    'outline',
    'en',
    'review',
    'seo',
    'pt',
    'fr',
    'es',
    'localize',
    'implement',
    'qa',
    'handoff',
  ])
    run('done', '01', stage, 'Verified');
  expect(run('status', '01')).toMatchObject([{ status: 'ready_for_review' }]);
  expect(() => run('done', '01', 'publish', 'URL')).toThrow(/ready/);
  run('reopen', '01', 'en');
  expect(run('resume')).toMatchObject([{ ready: ['en'] }]);
  expect(run('show', '01')).toMatchObject({
    tasks: expect.arrayContaining([
      expect.objectContaining({ key: 'pt', status: 'waiting' }),
    ]),
  });
});

it('links only AI translations to the English slug', () => {
  const render = (language: string, translationMethod?: 'ai' | 'human') =>
    renderToStaticMarkup(
      createElement(TranslationNotice, {
        post: {
          language,
          translationMethod,
          translations: [{ language: 'en', slug: 'original' }],
        },
        notice: 'AI',
        label: 'Original',
      }),
    );
  for (const lang of ['es', 'pt', 'fr']) {
    expect(render(lang, 'ai')).toContain('href="/en/blog/original"');
    expect(render(lang, 'human')).toBe('');
    expect(render(lang)).toBe('');
  }
  expect(render('en', 'ai')).toBe('');
});
