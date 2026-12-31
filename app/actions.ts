'use server';
import { randomBytes } from 'node:crypto';
import { Resend } from 'resend';
import { getTranslations } from 'next-intl/server';
import {
  contactSchema,
  newsletterSchema,
  type FormResult,
} from '@/lib/form-schema';
import { isFormReady, env } from '@/lib/env';
import { protect, redis, tokenHash } from '@/lib/security';
import { routing } from '@/lib/i18n/routing';
import { hasLocale } from 'next-intl';
export async function submitForm(
  kind: 'contact' | 'newsletter',
  localeValue: string,
  data: FormData,
): Promise<FormResult> {
  const locale = hasLocale(routing.locales, localeValue) ? localeValue : 'en';
  const t = await getTranslations({ locale, namespace: 'forms' });
  if (!isFormReady(kind)) return { status: 'error', message: t('unavailable') };
  const parsed = (
    kind === 'contact' ? contactSchema : newsletterSchema
  ).safeParse(Object.fromEntries(data));
  if (!parsed.success)
    return {
      status: 'error',
      message: t('invalid'),
      errors: Object.fromEntries(
        parsed.error.issues.map((issue) => [
          String(issue.path[0]),
          t('required'),
        ]),
      ),
    };
  try {
    const problem = await protect(data, kind);
    if (problem) return { status: 'error', message: t(problem) };
    const resend = new Resend(env.RESEND_API_KEY);
    if (kind === 'contact') {
      const contact = contactSchema.parse(parsed.data);
      const sent = await resend.emails.send({
        from: env.RESEND_FROM!,
        to: env.CONTACT_EMAIL,
        replyTo: contact.email,
        subject: `Website: ${contact.subject}`,
        text: `Name: ${contact.name}\nEmail: ${contact.email}\nReason: ${contact.subject}\n\n${contact.message}`,
      });
      if (sent.error) throw new Error('Contact delivery failed');
      const copy = {
        en: [
          'Thanks for reaching out',
          'Thanks for your message. I have received it and will get back to you when I can. — Sthefano',
        ],
        pt: [
          'Obrigado pelo contato',
          'Recebi sua mensagem e responderei assim que puder. — Sthefano',
        ],
        es: [
          'Gracias por escribir',
          'He recibido tu mensaje y responderé cuando pueda. — Sthefano',
        ],
        fr: [
          'Merci pour votre message',
          'J’ai bien reçu votre message et vous répondrai dès que possible. — Sthefano',
        ],
      }[locale];
      // Delivery is already accepted. An auto-reply failure must not invite a duplicate submission.
      try {
        await resend.emails.send({
          from: env.RESEND_FROM!,
          to: contact.email,
          subject: copy[0],
          text: copy[1],
        });
      } catch {
        console.error('Contact auto-reply failed');
      }
      const ct = await getTranslations({ locale, namespace: 'contact' });
      return { status: 'success', message: ct('success') };
    }
    const email = newsletterSchema.parse(parsed.data).email.toLowerCase();
    const addressLimit = await redis().set(
      `newsletter:cooldown:${tokenHash(email)}`,
      '1',
      { nx: true, ex: 120 },
    );
    const nt = await getTranslations({ locale, namespace: 'newsletter' });
    if (!addressLimit) return { status: 'success', message: nt('pending') };
    const token = randomBytes(32).toString('hex');
    const key = `newsletter:pending:${tokenHash(token)}`;
    await redis().set(key, { email, locale }, { ex: 86400 });
    const url = `${env.NEXT_PUBLIC_SITE_URL}/${locale}/newsletter/confirm?token=${token}`;
    const confirmCopy = {
      en: [
        'Confirm your Build Notes subscription',
        'Confirm your subscription using the link below. If you did not request this, ignore this email.',
      ],
      pt: [
        'Confirme sua inscrição no Build Notes',
        'Confirme sua inscrição pelo link abaixo. Se não solicitou, ignore este email.',
      ],
      es: [
        'Confirma tu suscripción a Build Notes',
        'Confirma tu suscripción con el enlace siguiente. Si no la solicitaste, ignora este correo.',
      ],
      fr: [
        'Confirmez votre inscription à Build Notes',
        'Confirmez votre inscription avec le lien ci-dessous. Si vous ne l’avez pas demandée, ignorez cet e-mail.',
      ],
    }[locale];
    const sent = await resend.emails.send({
      from: env.RESEND_FROM!,
      to: email,
      subject: confirmCopy[0],
      text: `${confirmCopy[1]}\n\n${url}\n\n24 hours / 24 horas / 24 heures`,
    });
    if (sent.error) {
      await redis().del(key, `newsletter:cooldown:${tokenHash(email)}`);
      throw new Error('Confirmation email failed');
    }
    return { status: 'success', message: nt('pending') };
  } catch {
    console.error(`Website ${kind} submission failed`);
    return { status: 'error', message: t('error') };
  }
}
