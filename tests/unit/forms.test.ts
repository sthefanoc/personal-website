import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it.each([
  ['configured', 'configured', true, true],
  ['configured', '', true, false],
  ['', 'configured', false, false],
])(
  'checks form availability with Resend "%s" and newsletter secret "%s"',
  async (apiKey, secret, contact, newsletter) => {
    vi.stubEnv('RESEND_API_KEY', apiKey);
    vi.stubEnv('RESEND_FROM', 'sender@example.com');
    vi.stubEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 'site');
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example.com');
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'token');
    vi.stubEnv('NEWSLETTER_TOKEN_SECRET', secret);

    const { isFormReady } = await import('@/lib/env');
    expect(isFormReady('contact')).toBe(contact);
    expect(isFormReady('newsletter')).toBe(newsletter);
  },
);
