'use client';
import { useId, useRef, useState, useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { submitForm } from '@/app/actions';
import {
  contactSchema,
  type ContactValues,
  type FormResult,
} from '@/lib/form-schema';
import { Button } from './ui/button';
function AntiSpam({
  action,
  widget,
}: {
  action: string;
  widget: React.RefObject<TurnstileInstance | null>;
}) {
  const t = useTranslations('forms');
  return (
    <>
      <div className="honeypot" aria-hidden="true">
        <label>
          {t('honeypot')}
          <input name="website" autoComplete="off" tabIndex={-1} />
        </label>
      </div>
      {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
        <Turnstile
          ref={widget}
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
          options={{ theme: 'auto', action }}
        />
      )}
    </>
  );
}
export function ContactForm() {
  const t = useTranslations('contact');
  const ft = useTranslations('forms');
  const locale = useLocale();
  const id = useId();
  const widget = useRef<TurnstileInstance>(null);
  const form = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<FormResult | null>(null);
  const [pending, start] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    setFocus,
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject: 'general' },
  });
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    void handleSubmit(() => {
      if (!form.current) return;
      const data = new FormData(form.current);
      start(async () => {
        const response = await submitForm('contact', locale, data);
        setResult(response);
        widget.current?.reset();
        if (response.errors) {
          for (const [key] of Object.entries(response.errors))
            setError(key as keyof ContactValues, { message: ft('required') });
          const first = Object.keys(response.errors)[0];
          if (first) setFocus(first as keyof ContactValues);
        }
        if (response.status === 'success') form.current?.reset();
      });
    })(event);
  };
  return (
    <form className="contact-form" ref={form} onSubmit={submit} noValidate>
      {(['name', 'email', 'subject', 'message'] as const).map((field) => (
        <div className="field" key={field}>
          <label htmlFor={`${id}-${field}`}>
            {t(field === 'email' ? 'emailLabel' : field)}
          </label>
          {field === 'subject' ? (
            <select
              id={`${id}-${field}`}
              {...register(field)}
              aria-invalid={!!errors[field]}
              aria-describedby={
                errors[field] ? `${id}-${field}-error` : undefined
              }
            >
              {(['general', 'project', 'opportunity', 'other'] as const).map(
                (value) => (
                  <option key={value} value={value}>
                    {t(value)}
                  </option>
                ),
              )}
            </select>
          ) : field === 'message' ? (
            <textarea
              id={`${id}-${field}`}
              {...register(field)}
              aria-invalid={!!errors[field]}
              aria-describedby={
                errors[field] ? `${id}-${field}-error` : undefined
              }
            />
          ) : (
            <input
              id={`${id}-${field}`}
              type={field === 'email' ? 'email' : 'text'}
              autoComplete={field === 'email' ? 'email' : 'name'}
              {...register(field)}
              aria-invalid={!!errors[field]}
              aria-describedby={
                errors[field] ? `${id}-${field}-error` : undefined
              }
            />
          )}{' '}
          {errors[field] && (
            <p className="field-error" id={`${id}-${field}-error`}>
              {ft('required')}
            </p>
          )}
        </div>
      ))}
      <AntiSpam action="contact" widget={widget} />
      <Button type="submit" disabled={pending}>
        {t(pending ? 'sending' : 'send')}
      </Button>
      <p className="form-status" role="status" aria-live="polite">
        {result?.message}
      </p>
    </form>
  );
}
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const t = useTranslations('newsletter');
  const locale = useLocale();
  const id = useId();
  const widget = useRef<TurnstileInstance>(null);
  const [result, setResult] = useState<FormResult | null>(null);
  const [pending, start] = useTransition();
  return (
    <form
      className="newsletter-form"
      action={(data) =>
        start(async () => {
          const response = await submitForm('newsletter', locale, data);
          setResult(response);
          widget.current?.reset();
        })
      }
    >
      <label className="sr-only" htmlFor={id}>
        {t('email')}
      </label>
      <div className="newsletter-inline">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={t('email')}
          aria-invalid={!!result?.errors?.email}
          aria-describedby={`${id}-status`}
        />
        <Button type="submit" disabled={pending}>
          {pending ? '…' : t('subscribe')}
        </Button>
      </div>
      <AntiSpam action="newsletter" widget={widget} />
      {!compact && <p className="form-note">{t('promise')}</p>}
      <p
        className="form-status"
        id={`${id}-status`}
        role="status"
        aria-live="polite"
      >
        {result?.message}
      </p>
    </form>
  );
}
