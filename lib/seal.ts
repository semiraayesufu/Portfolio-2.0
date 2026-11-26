/* Build-time encryption for locked case studies. Runs only on the server during `next build`.
   Images for locked cases live in /private (never published) and are embedded as data URIs
   inside the encrypted payload. */
import { webcrypto as wc } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CaseStudy } from '@/lib/cases';

/* Set CASE_PASSWORD in Vercel to change it. The fallback keeps local builds working. */
const PASSWORD = (process.env.CASE_PASSWORD || 'open sesame').trim().toLowerCase();
const ITER = 210000;

const toB64 = (u: Uint8Array) => Buffer.from(u).toString('base64');

function inline(src: string) {
  const m = src.match(/^\/assets\/cases\/([^/]+)\/(.+)$/);
  if (!m) return src;
  const file = join(process.cwd(), 'private', 'cases', m[1], m[2]);
  if (!existsSync(file)) return src;
  const ext = file.split('.').pop();
  const mime = ext === 'webp' ? 'image/webp' : ext === 'png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${readFileSync(file).toString('base64')}`;
}

export async function seal(c: CaseStudy) {
  const withImages: CaseStudy = {
    ...c,
    hero: inline(c.hero),
    sections: c.sections.map(s => ({ ...s, blocks: s.blocks.map(b => (b.t === 'img' ? { ...b, src: inline(b.src) } : b)) })),
  };
  const salt = wc.getRandomValues(new Uint8Array(16));
  const iv = wc.getRandomValues(new Uint8Array(12));
  const base = await wc.subtle.importKey('raw', new TextEncoder().encode(PASSWORD), 'PBKDF2', false, ['deriveKey']);
  const key = await wc.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const data = new Uint8Array(await wc.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(withImages))));
  return { salt: toB64(salt), iv: toB64(iv), data: toB64(data), iter: ITER };
}
