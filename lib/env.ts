import { z } from 'zod';
const optional = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.string().optional(),
);
export const env = z
  .object({
    NEXT_PUBLIC_SITE_URL: z.string().url().default('https://sthefanoc.com'),
    NEXT_PUBLIC_SANITY_PROJECT_ID: optional,
    NEXT_PUBLIC_SANITY_DATASET: z.string().default('production'),
    SANITY_API_READ_TOKEN: optional,
    SANITY_API_WRITE_TOKEN: optional,
    SANITY_WEBHOOK_SECRET: optional,
    RESEND_API_KEY: optional,
    RESEND_FROM: optional,
    CONTACT_EMAIL: z.string().email().default('sthefano@masteradin.com'),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: optional,
    TURNSTILE_SECRET_KEY: optional,
    UPSTASH_REDIS_REST_URL: optional,
    UPSTASH_REDIS_REST_TOKEN: optional,
    NEWSLETTER_TOKEN_SECRET: optional,
  })
  .parse(process.env);
const sharedFormsReady = Boolean(
  env.RESEND_API_KEY &&
    env.RESEND_FROM &&
    env.TURNSTILE_SECRET_KEY &&
    env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
    env.UPSTASH_REDIS_REST_URL &&
    env.UPSTASH_REDIS_REST_TOKEN,
);

export function isFormReady(kind: 'contact' | 'newsletter') {
  return (
    sharedFormsReady &&
    (kind === 'contact' || Boolean(env.NEWSLETTER_TOKEN_SECRET))
  );
}
