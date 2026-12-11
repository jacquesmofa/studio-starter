import { useState } from 'react';
import { canSend, sendForm } from '../lib/forms';
import { useLang } from '../lib/i18n';

/** Accessible form with a honeypot. Sends via Web3Forms, else opens the visitor's email app. */
export default function ContactForm({ subject, choices, choiceLabel, extra }: { subject: string; choices?: string[]; choiceLabel?: string; extra?: { name: string; label: string; type?: string }[] }) {
  const { t } = useLang();
  const L = t.form;
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'email' | 'error'>('idle');
  const [error, setError] = useState('');
  const field = 'w-full rounded-card border border-line bg-paper px-4 py-3.5 text-ink outline-none transition-colors focus:border-brand';
  const label = 'mb-1.5 block text-sm font-semibold text-muted';

  if (!canSend) return <p className="text-muted">{L.unavailable}</p>;
  if (state === 'sent' || state === 'email')
    return <p role="status" className="rounded-card border border-brand bg-soft p-6 text-lg text-ink">{state === 'sent' ? L.sent : L.sentEmailApp}</p>;

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setState('sending');
        const form = e.currentTarget;
        const chosen = new FormData(form).get('topic');
        const r = await sendForm(form, chosen ? `${subject}: ${chosen}` : subject);
        if (r.ok) setState(r.via === 'web3forms' ? 'sent' : 'email');
        else {
          setError(r.error);
          setState('error');
        }
      }}
    >
      <div><label htmlFor="f-name" className={label}>{L.name}</label><input id="f-name" name="name" required autoComplete="name" className={field} /></div>
      <div><label htmlFor="f-email" className={label}>{L.email}</label><input id="f-email" name="email" type="email" required autoComplete="email" className={field} /></div>
      <div><label htmlFor="f-phone" className={label}>{L.phone}</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" className={field} /></div>
      {choices && choices.length > 0 && (
        <div>
          <label htmlFor="f-topic" className={label}>{choiceLabel}</label>
          <select id="f-topic" name="topic" className={field}>{choices.map((c) => <option key={c}>{c}</option>)}</select>
        </div>
      )}
      {extra?.map((x) => (
        <div key={x.name}><label htmlFor={`f-${x.name}`} className={label}>{x.label}</label><input id={`f-${x.name}`} name={x.name} type={x.type || 'text'} className={field} /></div>
      ))}
      <div className="sm:col-span-2"><label htmlFor="f-message" className={label}>{L.message}</label><textarea id="f-message" name="message" rows={5} required className={field} /></div>
      <input type="checkbox" name="botcheck" tabIndex={-1} className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={state === 'sending'} className="btn disabled:opacity-60">{state === 'sending' ? L.sending : L.send} <i className="ri-send-plane-2-line" aria-hidden="true" /></button>
        {state === 'error' && <p role="alert" className="text-sm font-semibold text-brand">{error}</p>}
      </div>
    </form>
  );
}
