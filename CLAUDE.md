# Connected PNW — Claude Code Project Guide

## What this is
A multi-page static website for **Connected PNW**, a guided dating and relational skills program (not therapy, not a dating service) co-founded by Miri Arie and Nina Helms. Based in the Pacific Northwest.

## Stack
- **Framework**: Astro 5, static output (`npm run build` → `dist/`)
- **Styling**: Tailwind CSS + custom CSS variables in `src/styles/global.css`
- **Content**: Astro Content Collections — all user-facing text lives in `src/content/site/*.md`
- **Hosting**: Self-hosted on **eli** (home mini PC). Nginx serves `dist/` on `127.0.0.1:8080` only. Visitors reach it through a **Cloudflare Tunnel** (`eli-connectedpnw`, service `cloudflared-connectedpnw` on eli) in the connectedpnw.com Cloudflare account — routes for `connectedpnw.com`, `www` and a test address `eli-test`. No port-forwards, no DuckDNS.
- **Deploy**: A **GitHub Actions self-hosted runner runs on eli** (label `eli`). On push to `main` it builds on the box and publishes locally with `rsync` to `/var/www/connectedpnw/dist/` — no SSH, no deploy secrets (`.github/workflows/deploy.yml`).
- **TLS**: Terminated by Cloudflare at the edge (Always Use HTTPS on); no origin certificate or certbot.
- **Booking**: Scheduling buttons link straight to TidyCal (`contact_redirect_url` in `contact.md`), using the shared `src/components/BookingAction.astro` and the bottom-of-page `FoundingCohortCall.astro` card (pass `founder="Miri"` or `"Nina"`, alternating page to page; `IntroCall.astro` is no longer used). Booking does not go through Formspree or MailerLite.
- **Forms**: Formspree — form ID configured in `contact.md` (`contact_form_action`). The `/contact` form is an optional question form; MailerLite only receives visitors who tick the consent box
- **Email**: Cloudflare Email Routing → personal Gmail accounts
- **Analytics**: Plausible CE self-hosted at `analytics.16jets.com` (mini-PC, Docker, Cloudflare Tunnel)
- **SEO**: OG/Twitter Card tags, JSON-LD (`EducationalOrganization`), sitemap, robots.txt — all in `Base.astro` / `astro.config.mjs`

## Key commands
```bash
npm run dev      # local dev server at localhost:4321
npm run build    # build to dist/
npm run preview  # preview dist/ locally
```

## Pages
| Route | File | Content source |
|---|---|---|
| `/` | `src/pages/index.astro` | `home.md` + the four phases from `how.md` |
| `/how-it-works` | `src/pages/how-it-works.astro` | `how.md` |
| `/about` | `src/pages/about.astro` | `team.md` (nav label: "Founders") |
| `/events` | `src/pages/events.astro` | `events.md` |
| `/faq` | `src/pages/faq.astro` | `faq.md` |
| `/contact` | `src/pages/contact.astro` | `contact.md` (booking link + optional question form) |
| `/blog/` | `src/pages/blog/index.astro` | `blog.md` + `src/content/posts/` |
| `/thanks` | `src/pages/thanks.astro` | Hardcoded (post-form redirect) |

## Content files (`src/content/site/`)
- `home.md` — hero, audience split, feature rules, closing CTA band
- `how.md` — the four program phases (plus `timeline_steps`, kept in the same order, the `value_*` price section, and the `benefit_*` Perks at Work note inside it); the short form of each phase also renders on the home page
- `team.md` — Founders page: intro narrative, short bios, "How We Hold the Space" values
- `faq.md` — FAQ items
- `contact.md` — booking/question page, the TidyCal booking URL (`contact_redirect_url`) and the shared scheduling button label (`cta_label`), Formspree/MailerLite action URLs
- `blog.md` — blog listing page heading/intro
- `events.md` — events list (upcoming/past split by `date` at build time)
- `banner.md` — home-page-only banner image (`enabled`, image + optional mobile image, link, dismissible, date window); rendered by `src/components/Banner.astro` at the top of `index.astro`

## Content schema
Defined in `src/content/config.ts`. All fields optional except `title`.
Founder bios use `bio: string` for the short form; `sections: [{heading?, paragraphs: []}]` is still supported for long, multi-part bios.
Any section that shows a photo takes `image` / `image_alt` / `image_placeholder` and renders through `src/components/ImageSlot.astro`, which falls back to a labelled dashed box when `image` is absent.

## CSS approach
All component styles and CSS custom properties (light + dark theme) live in `src/styles/global.css`. Tailwind handles layout utilities. Dark mode is driven by `data-theme` on `<html>` — no Tailwind dark: prefix needed. Do not add hardcoded color values to .astro files; use `var(--color-*)`.

## Theming
Light/dark toggle is in `src/layouts/Base.astro` (inline script). It always starts in light mode and the choice is not persisted across page loads — it does **not** currently read `prefers-color-scheme` or `localStorage`, despite what the toggle implies.

Accent colours: `--color-primary` (forest green) for structure and links, `--color-accent` (coral) for the feature top-rules and the CTA band. Both are defined for light and dark.

## Key constraints
- **Zero hardcoded text in .astro files** — all copy comes from content collections
- Non-technical staff edit `src/content/site/*.md` via GitHub web UI; don't restructure frontmatter keys they depend on without updating EDITING.md


## Documentation
- `docs/EDITING.md` — for non-technical staff (text, images, colors)
- `docs/DEV.md` — developer reference (adding pages, SSR, Decap CMS, blog)
- `docs/DEPLOY.md` — hosting (self-hosted on eli via Cloudflare Tunnel), self-hosted runner deploy, Nginx config, troubleshooting
