import 'server-only';
import { Resend } from 'resend';
import { env } from './env';
export interface NewsletterProvider {
  subscribe(email: string, locale: string): Promise<void>;
}
export class ResendNewsletterProvider implements NewsletterProvider {
  async subscribe(email: string, locale: string) {
    const client = new Resend(env.RESEND_API_KEY);
    const existing = await client.contacts.get({ email });
    if (existing.data) {
      const updated = await client.contacts.update({
        id: existing.data.id,
        unsubscribed: false,
        properties: { locale },
      });
      if (updated.error) throw new Error('Could not update newsletter contact');
      return;
    }
    if (existing.error && existing.error.name !== 'not_found')
      throw new Error('Could not check newsletter contact');
    const result = await client.contacts.create({
      email,
      unsubscribed: false,
      properties: { locale },
    });
    if (result.error) throw new Error('Could not save newsletter contact');
  }
}
export const newsletterProvider: NewsletterProvider =
  new ResendNewsletterProvider();
