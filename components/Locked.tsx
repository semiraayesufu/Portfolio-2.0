'use client';
/* Password gate for case studies under NDA. No password is set yet, so every attempt
   shows the request-access message. When a password is chosen, compare its SHA-256 here. */
import { useState } from 'react';
import { site } from '@/lib/content';

const HASH = ''; // SHA-256 of the password, once one is chosen

async function sha256(t: string) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

export default function Locked({ org, title, kind, year }: { org: string; title: string; kind: string; year: string }) {
  const [pw, setPw] = useState('');
  const [state, setState] = useState<'idle' | 'wrong' | 'open'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pw.trim()) return;
    setState(HASH && (await sha256(pw.trim())) === HASH ? 'open' : 'wrong');
  };

  return (
    <section className="lock">
      <div className="lock-card">
        <span className="lock-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /><circle cx="12" cy="15.5" r="1.3" /></svg>
        </span>
        <p className="lock-kick">{org} / {kind} {year}</p>
        <h1>{title}</h1>
        <p className="lock-note">This case study is protected under NDA. Enter the password to view it.</p>
        {state === 'open' ? (
          <p className="lock-msg">Unlocked. The full case study is on its way.</p>
        ) : (
          <form className="lock-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="lock-pw">Password</label>
            <input id="lock-pw" type="password" autoComplete="off" placeholder="Password" value={pw}
              onChange={e => { setPw(e.target.value); if (state === 'wrong') setState('idle'); }} />
            <button type="submit">Unlock</button>
          </form>
        )}
        {state === 'wrong' && (
          <p className="lock-msg" role="alert">That password isn’t right. To request access, email <a href={`mailto:${site.email}?subject=Access to The New York Times case study`}>{site.email}</a>.</p>
        )}
        {state === 'idle' && (
          <p className="lock-help">Don’t have it? Email <a href={`mailto:${site.email}?subject=Access to The New York Times case study`}>{site.email}</a> to request access.</p>
        )}
      </div>
    </section>
  );
}
