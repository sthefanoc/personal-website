import { defineEnableDraftMode } from 'next-sanity/draft-mode';
import { sanityClient } from '@/lib/sanity/client';
import { env } from '@/lib/env';
export async function GET(request: Request) {
  if (!sanityClient || !env.SANITY_API_READ_TOKEN)
    return new Response('Draft preview is not configured', { status: 503 });
  return defineEnableDraftMode({
    client: sanityClient.withConfig({ token: env.SANITY_API_READ_TOKEN }),
  }).GET(request);
}
