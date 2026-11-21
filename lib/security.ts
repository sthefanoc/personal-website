import 'server-only';
import { headers } from 'next/headers';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { createHmac } from 'node:crypto';
import { env } from './env';
export function redis() {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN)
    throw new Error('Redis is not configured');
  return new Redis({
    url: env.UPSTASH_REDIS_REST_URL,
    token: env.UPSTASH_REDIS_REST_TOKEN,
  });
}
export function tokenHash(token: string) {
  if (!env.NEWSLETTER_TOKEN_SECRET)
    throw new Error('Newsletter token secret is not configured');
  return createHmac('sha256', env.NEWSLETTER_TOKEN_SECRET)
    .update(token)
    .digest('hex');
}
export async function protect(data: FormData, action: string) {
  if (data.get('website')) return 'blocked';
  if (
    !env.TURNSTILE_SECRET_KEY ||
    !env.UPSTASH_REDIS_REST_URL ||
    !env.UPSTASH_REDIS_REST_TOKEN
  )
    return 'unavailable';
  const h = await headers();
  // Only use the hosting provider’s connection header; never trust arbitrary x-forwarded-for.
  const ip = process.env.VERCEL
    ? h.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()
    : process.env.NETLIFY
      ? h.get('x-nf-client-connection-ip')
      : 'local';
  const limiter = new Ratelimit({
    redis: redis(),
    limiter: Ratelimit.slidingWindow(5, '10 m'),
    prefix: `website:${action}`,
    analytics: false,
  });
  if (!(await limiter.limit(ip || 'unknown')).success) return 'limited';
  const token = data.get('cf-turnstile-response');
  if (typeof token !== 'string' || !token || token.length > 2048)
    return 'blocked';
  const result = (await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
      }),
      signal: AbortSignal.timeout(8000),
    },
  ).then((r) => r.json())) as {
    success: boolean;
    hostname?: string;
    action?: string;
  };
  const allowedHost =
    process.env.NODE_ENV === 'production'
      ? new URL(env.NEXT_PUBLIC_SITE_URL).hostname
      : 'localhost';
  return result.success &&
    result.hostname === allowedHost &&
    result.action === action
    ? null
    : 'blocked';
}
