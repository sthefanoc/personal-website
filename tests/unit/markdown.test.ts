import { describe, it, expect } from 'vitest';
import { renderMarkdown, escapeXml, readingTime } from '../../lib/markdown';
import { contactSchema } from '../../lib/form-schema';
describe('Markdown publishing', () => {
  it('renders highlighted code with filenames, line numbers and line highlights', async () => {
    const html = await renderMarkdown(
      '```typescript title="example.ts" showLineNumbers {2}\nconst answer: number = 42;\nconsole.log(answer);\n```',
    );
    expect(html).toContain('example.ts');
    expect(html).toContain('data-line-numbers');
    expect(html).toContain('data-highlighted-line');
    expect(html).toContain('--shiki-dark');
  });
  it('removes HTML injection and unsafe links', async () => {
    const html = await renderMarkdown(
      '<script>alert(1)</script>\n\n[bad](javascript:alert(1))',
    );
    expect(html).not.toContain('<script');
    expect(html).not.toContain('href="javascript:');
  });
  it('renders GFM tables, task lists, footnotes and heading anchors', async () => {
    const html = await renderMarkdown(
      '# Heading\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n- [x] Done\n\nA note[^1]\n\n[^1]: Context',
    );
    expect(html).toContain('<table>');
    expect(html).toContain('type="checkbox"');
    expect(html).toContain('footnote');
    expect(html).toContain('href="#heading"');
  });
  it('escapes feed content and estimates reading time', () => {
    expect(escapeXml('<a>&')).toBe('&lt;a&gt;&amp;');
    expect(readingTime('word '.repeat(440))).toBe(2);
  });
});
describe('contact validation', () => {
  it('rejects invalid and oversized messages', () => {
    expect(
      contactSchema.safeParse({
        name: 'A',
        email: 'bad',
        subject: 'general',
        message: 'short',
      }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({
        name: 'Name',
        email: 'a@example.com',
        subject: 'general',
        message: 'x'.repeat(5001),
      }).success,
    ).toBe(false);
  });
});
