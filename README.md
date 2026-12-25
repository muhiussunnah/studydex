# StudyDex

The website for **StudyDex** — free study guides, with an admin panel
at `/admin`. Built from scratch with Next.js 15 (App Router), TypeScript strict,
Tailwind CSS v4, and Framer Motion.

Live: **https://studydex.io** (Cloudflare Workers, built with OpenNext)

---

## Stack

| Concern        | Choice                                                        |
| -------------- | ------------------------------------------------------------ |
| Framework      | Next.js 15 App Router, React 19, TypeScript (strict)         |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`) + CSS custom properties |
| Motion         | Framer Motion (micro-interactions, respects reduced-motion)  |
| Fonts          | next/font/local — Fraunces (display) + Inter Tight + JetBrains Mono |
| Content        | Typed `/src/content` dir + MDX blog (`next-mdx-remote/rsc`)  |
| Forms          | Server actions + Zod + in-process rate limit + honeypot      |
| Images         | next/image (AVIF/WebP) + sharp; all visuals are coded, no stock |
| SEO            | Metadata API, JSON-LD, dynamic OG (next/og), sitemap, robots |
| Security       | Nonce-based CSP + HSTS + headers via `middleware.ts`         |
| Tests          | Vitest (units) + Playwright (+ axe-core a11y)                |

## Getting started

```bash
npm install
cp .env.example .dev.vars    # optional — everything has safe defaults
npm run dev                  # http://localhost:3000
```

## Scripts

| Script              | Purpose                                   |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Dev server                                |
| `npm run build`     | Production build (fails on TS errors)     |
| `npm run start`     | Serve the production build on :3000       |
| `npm run typecheck` | `tsc --noEmit`                            |
| `npm run lint`      | ESLint (Next core-web-vitals + TS)        |
| `npm run test`      | Vitest unit tests                         |
| `npm run test:e2e`  | Playwright smoke + axe a11y               |
| `npm run analyze`   | Bundle analyzer                           |
| `npm run cf:preview`| The Cloudflare build, on this machine     |

## Configuration

`src/config/site.ts` is the **single source of truth** — brand, contact, social,
theme, analytics, CTAs, and feature flags — validated with Zod at load time.
Every component reads from it; there are no hardcoded brand strings. Env vars are
documented in `.env.example` and are all optional (features degrade gracefully).

## Content

- **Study modes, pricing, FAQ, subjects** — typed data in `src/content/*.ts`.
- **Blog** — MDX files in `src/content/blog/*.mdx`, rendered statically. Add a
  file with frontmatter (`title`, `description`, `date`, `author`, `tags`) and it
  appears automatically in the list, sitemap, and gets an OG image.

## Deploy

Push to `main`. Cloudflare (Workers & Pages → `studydex`) builds the commit and
puts it live a few minutes later. Nothing else is needed for new content:

1. Add or change guides in `src/content/study-guides/<subject>/<slug>.md`
   (images in `public/guides/<slug>/`).
2. `git commit` and `git push`.

A guide with a future `publishAt` ships in the build but answers 404 until that
time. Then it opens by itself, and a cron job tells IndexNow (Bing) about it.

| Piece                          | Where                                                 |
| ------------------------------ | ----------------------------------------------------- |
| Worker settings and bindings   | `wrangler.jsonc`                                      |
| Entry point, D1 tables, cron   | `cloudflare/`                                         |
| Admin data (settings, menus …) | D1 database `studydex-cms` (`cloudflare/schema.sql`)  |
| Uploaded images                | R2 bucket `studydex-uploads`                          |
| Built pages                    | R2 bucket `studydex-page-cache`                       |
| Passwords and API keys         | Dashboard: Settings → Variables and Secrets           |

Build command `npx opennextjs-cloudflare build`, deploy command
`npx opennextjs-cloudflare deploy`. The domain is registered at Hostinger and the
hello@studydex.io mailbox is there too; the DNS records live in Cloudflare.

`/deploy` and the `Dockerfile` run the same app on a plain Linux server. The live
site does not use them.

## Accessibility

WCAG 2.2 AA target: semantic landmarks, one `h1` per page, visible focus rings,
full keyboard paths, skip link, focus-trapped mobile menu, `prefers-reduced-motion`
honored, contrast-checked tokens. `npm run test:e2e` runs axe-core against the
key routes and fails on any violation.

## License

Proprietary — © StudyDex.
