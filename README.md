# Semira Yesufu, portfolio

Next.js (App Router) with a static export. Plain HTML, CSS and JavaScript come out the other end in `/out`.

## Run it

```bash
npm install      # once
npm run dev      # http://localhost:3000, reloads as you edit
npm run build    # writes the finished site to /out
```

## Where things live

| What | File |
|---|---|
| All words: work tiles, builds, quotes, About lists, links | `lib/content.ts` |
| Hero name swap order and photos | `lib/content.ts` (`nameLoop`, `heroPhotos`) |
| Home page layout | `app/page.tsx` |
| About page | `app/about/page.tsx` |
| Styles, colours, motion | `app/globals.css` |
| Hero motion, letter sounds, photo frame | `components/Hero.tsx` |
| Line-by-line text reveal | `components/Lines.tsx` |
| Click sounds and the sound toggle | `components/Sound.tsx` |
| Smooth scrolling (Lenis) | `components/SmoothScroll.tsx` |
| Photos | `public/assets/` |

## Publish

- **Vercel:** import the GitHub repo. It detects Next.js and builds on every push. Add `semirayesufu.com` under Domains.
- **GitHub Pages:** run `npm run build` and publish the `out` folder.

The first static version of the site is kept in `_static-v1/` for reference.
