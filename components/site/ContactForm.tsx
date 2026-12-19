'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Arrow } from '@/components/site/Arrow';
import { SITE } from '@/lib/site';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'invalid'; fields: string[] }
  | { kind: 'rate' }
  | { kind: 'failed'; mailto: string };

export function ContactForm() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const invalid = status.kind === 'invalid' ? status.fields : [];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const value = (k: string) => String(fd.get(k) || '').trim();

    const body = {
      name: value('name'),
      company: value('company'),
      email: value('email'),
      phone: value('phone'),
      topic: value('topic'),
      message: value('message'),
      locale,
      website: value('website'),
    };

    // If the form cannot deliver, the visitor can still send the same text by email.
    const mailto =
      `mailto:${SITE.email}?subject=${encodeURIComponent(`[B&F] ${body.topic || 'Project'} — ${body.name}`)}` +
      `&body=${encodeURIComponent(
        [body.message, '', body.name, body.company, body.email, body.phone].filter(Boolean).join('\n'),
      )}`;

    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        form.reset();
        setStatus({ kind: 'sent' });
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (res.status === 400 && Array.isArray(json?.fields)) {
        setStatus({ kind: 'invalid', fields: json.fields });
      } else if (res.status === 429) {
        setStatus({ kind: 'rate' });
      } else {
        setStatus({ kind: 'failed', mailto });
      }
    } catch {
      setStatus({ kind: 'failed', mailto });
    }
  }

  const optional = <small>({t('optional')})</small>;

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="cf-name">{t('name')}</label>
        <input id="cf-name" name="name" required maxLength={80} autoComplete="name" aria-invalid={invalid.includes('name')} />
      </div>
      <div className="field">
        <label htmlFor="cf-company">
          {t('company')} {optional}
        </label>
        <input id="cf-company" name="company" maxLength={120} autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="cf-email">{t('email')}</label>
        <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" aria-invalid={invalid.includes('email')} />
      </div>
      <div className="field">
        <label htmlFor="cf-phone">
          {t('phone')} {optional}
        </label>
        <input id="cf-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
      </div>
      <div className="field full">
        <label htmlFor="cf-topic">{t('topic')}</label>
        <select id="cf-topic" name="topic" defaultValue="">
          <option value="">{t('topicPlaceholder')}</option>
          {(t.raw('topics') as string[]).map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="cf-message">{t('message')}</label>
        <textarea
          id="cf-message"
          name="message"
          required
          maxLength={4000}
          rows={4}
          placeholder={t('messagePlaceholder')}
          aria-invalid={invalid.includes('message')}
        />
      </div>

      {/* Honeypot: people never see or fill this. */}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div role="status" aria-live="polite" style={{ gridColumn: '1 / -1', display: 'contents' }}>
        {status.kind === 'sent' && <p className="form-status">{t('success')}</p>}
        {status.kind === 'invalid' && <p className="form-status is-error">{t('errorInvalid')}</p>}
        {status.kind === 'rate' && <p className="form-status is-error">{t('errorRate')}</p>}
        {status.kind === 'failed' && (
          <p className="form-status is-error">
            {t('errorIntro')} <a href={status.mailto}>{t('errorAction')}</a>
          </p>
        )}
      </div>

      <div className="form-foot">
        <p className="t-small muted">{t('note')}</p>
        <button type="submit" className="btn btn-ink" disabled={status.kind === 'sending'}>
          {status.kind === 'sending' ? t('sending') : t('submit')}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
