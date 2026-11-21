import type { NextRequest } from 'next/server';
import { revalidateTag, revalidatePath } from 'next/cache';
import { parseBody } from 'next-sanity/webhook';
import { env } from '@/lib/env';
export async function POST(request: NextRequest) {
  if (!env.SANITY_WEBHOOK_SECRET)
    return new Response('Webhook is not configured', { status: 503 });
  const { isValidSignature, body } = await parseBody<{ _type: string }>(
    request,
    env.SANITY_WEBHOOK_SECRET,
  );
  if (!isValidSignature || !body)
    return new Response('Invalid signature', { status: 401 });
  revalidateTag('content', { expire: 0 });
  revalidatePath('/[locale]', 'layout');
  return Response.json({ revalidated: true });
}
