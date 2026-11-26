'use client';
/* Password gate for case studies under NDA. The case is encrypted at build time
   (PBKDF2 + AES-GCM), so nothing readable ships until the right password decrypts it. */
import { useEffect, useState } from 'react';
import CaseBody from '@/components/CaseBody';
import type { CaseStudy } from '@/lib/cases';
import { site } from '@/lib/content';

export type Sealed = { salt: string; iv: string; data: string; iter: number };

const b64 = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function open(sealed: Sealed, pw: string): Promise<CaseStudy> {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(sealed.salt), iterations: sealed.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(sealed.iv) }, key, b64(sealed.data));
  return JSON.parse(new TextDecoder().decode(plain));
}

const KEY = 'sy-case-pw';

export default function LockedCase({ sealed, org, title, kind, year, cover }: { sealed: Sealed; org: string; title: string; kind: string; year?: string; cover?: string }) {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [state, setState] = useState<'idle' | 'busy' | 'wrong'>('idle');
  const [c, setC] = useState<CaseStudy | null>(null);

  const tryOpen = async (p: string, remember: boolean) => {
    setState('busy');
    try {
      const data = await open(sealed, p);
      setC(data); setState('idle');
      if (remember) { try { sessionStorage.setItem(KEY, p); } catch {} }
      window.scrollTo(0, 0);
    } catch { setState('wrong'); }
  };

  /* one password opens every locked case for the rest of the visit */
  useEffect(() => {
    let saved: string | null = null;
    try { saved = sessionStorage.getItem(KEY); } catch {}
    if (saved) open(sealed, saved).then(setC).catch(() => {});
  }, [sealed]);

  if (c) return <CaseBody c={c} />;

  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Access to the ${org} case study`)}`;
  return (
    <section className="lock">
      <div className="lock-card" style={cover ? { ['--lock-cover' as string]: `url(${cover})` } : undefined}>
        <span className="lock-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /><circle cx="12" cy="15.5" r="1.3" /></svg>
        </span>
        <p className="lock-kick">{org} / {kind}{year ? `, ${year}` : ''}</p>
        <h1>{title}</h1>
        <p className="lock-note">This case study contains confidential client information. Enter the password to view it.</p>
        <form className="lock-form" onSubmit={e => { e.preventDefault(); if (pw.trim()) tryOpen(pw.trim().toLowerCase(), true); }}>
          <label className="sr-only" htmlFor="lock-pw">Password</label>
          <span className="lock-field">
            <input id="lock-pw" type={show ? 'text' : 'password'} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Password" value={pw}
              onChange={e => { setPw(e.target.value); if (state === 'wrong') setState('idle'); }} />
            <button type="button" className="lock-eye" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} onClick={() => setShow(v => !v)}>
              {show
                ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18" /><path d="M10.6 5.1A9.9 9.9 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.3 2.4-2.6 3.7M6.6 6.6C4.4 8 2.8 10.2 2 12c1 2.5 5 7 10 7 1.7 0 3.3-.5 4.6-1.3" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg>
                : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c1-2.5 5-7 10-7s9 4.5 10 7c-1 2.5-5 7-10 7S3 14.5 2 12z" /><circle cx="12" cy="12" r="3" /></svg>}
            </button>
          </span>
          <button type="submit" disabled={state === 'busy'}>{state === 'busy' ? 'Checking…' : 'Unlock'}</button>
        </form>
        {state === 'wrong'
          ? <p className="lock-msg" role="alert">That password isn’t right. To request access, email <a href={mail}>{site.email}</a>.</p>
          : <p className="lock-help">Don’t have it? Email <a href={mail}>{site.email}</a> to request access.</p>}
      </div>
    </section>
  );
}
