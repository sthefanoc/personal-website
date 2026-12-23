import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { routing } from '../../lib/i18n/routing';

function messageKeys(value: unknown, key = ''): string[] {
  if (typeof value === 'string') {
    expect(value.trim(), key).not.toBe('');
    return [key];
  }
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error(`Invalid translation at ${key}`);
  return Object.entries(value).flatMap(([name, child]) =>
    messageKeys(child, key ? `${key}.${name}` : name),
  );
}

function keys(locale: string) {
  return messageKeys(
    JSON.parse(readFileSync(`messages/${locale}.json`, 'utf8')),
  ).sort();
}

describe('translation parity', () => {
  const reference = keys(routing.defaultLocale);
  for (const locale of routing.locales) {
    it(`provides all messages in ${locale}`, () => {
      expect(keys(locale)).toEqual(reference);
    });
  }
});
