# Semira Yesufu's portfolio (semirayesufu.com)

Next.js 15 (App Router) with a static export. Every push to `main` on GitHub deploys to Vercel (project `semira-portfolio`) and goes live at semirayesufu.com.

## Where the words live

| To change | Edit |
|---|---|
| Home hero, record, project cards, Beyond the 9 to 5 cards, talks, testimonials, travel photos and their place names, links | `lib/content.ts` |
| Every case study (NYT, Jesa AI, Blue, Heritage, Elevate and the rest): text, blocks, scroll-story steps | `lib/cases.ts` |
| About page (backstory, topics, fellowships) | `app/about/page.tsx` |
| Resources page | `app/resources/page.tsx` |
| Projects page intro | `app/projects/page.tsx` |
| Home Speaking blurb and press kit line | `components/Speaking.tsx` |
| Beyond the 9 to 5 section on the home page | `components/Beyond.tsx` |
| Header menu | `components/SiteHeader.tsx` |
| Styles, colours, type sizes | `app/globals.css` (later rules override earlier ones, so add overrides at the end) |
| Case study scroll animations | `components/ChapterStory.tsx` |

For a small copy change, find the sentence with a search across `lib/`, `app/` and `components/`, change only that text, and leave the surrounding markup and highlight spans alone.

## Build and check

```bash
npm install                                  # once
npm run dev                                  # http://localhost:3000
CASE_PASSWORD='open-sesame' npx next build   # full build into /out
```

`open-sesame` is a local test value only. The real case password lives in Vercel's `CASE_PASSWORD` environment variable. Never write the real password into any file.

Check a change on a phone-width screen (about 390px) as well as desktop. Nothing should overlap and no page should scroll sideways.

## Publishing

- Commit as Semira, so the work counts on her GitHub graph:
  `git -c user.name="Semira Yesufu" -c user.email="ysemiraefe@gmail.com" commit -m "..."`
- Push to `main`. Vercel builds and publishes in about a minute.
- Batch related edits into one push to keep Vercel deployments down.

## Confidential cases

- Heritage and Elevate Ventures stay password-locked. Elevate can never be unlocked.
- Their text is sealed at build time by `lib/seal.ts`. Keep confidential text inside the case data in `lib/cases.ts`, never in components or files under `public/`.
- Elevate's company is called **Kinesa Health**, a changed name. Never use the real company name, its product names, location, patent, funding or product photos anywhere in the repo.
- This repository is public on GitHub.

## Design rules

- Fonts: Fraunces for display and headings, Geist for body text, DM Mono only for small labels.
- No numbers with a dot or slash inside the zero.
- No Claude-style cream and orange colours.
- No numbered circles or rows of dots.
- Nothing slanted or tilted.
- Vary highlight colours (green, pink, violet), not only green.
- Each case study uses its own brand colours, matching its project card.
- Keep font sizes even across the site. Body text is 15.5px on desktop and 14.5px on phones, letter spacing -0.022em. The About quote stays in Newsreader italic.
- Light mode has no grain texture. Dark mode keeps it.

## Writing style

- British spelling. First person, warm, clear, MBA-level.
- No em dashes, semicolons or mid-sentence colons. Split into short sentences instead.
- Never use "something". Don't chain clauses with "so". No "It's not X, it's Y".
- Refine dictated notes into clean copy. Never paste them word for word.
- In the backstory, Selar comes first, then Blue Fintech, then Path4Her ("Early on, that looked like…").
