# Editing Guide — Connected PNW

This guide is for anyone updating the website's text, images, or basic appearance — including an AI agent editing on someone's behalf. You don't need to know how to code. All edits are made by changing plain text files on GitHub, either through the GitHub web UI (people) or the GitHub API (agents — see [Editing via the GitHub API](#editing-via-the-github-api-for-ai-agents)).

---

## How edits work

Every piece of text on the site lives in a file inside the `src/content/site/` folder. You edit these files on GitHub, save (commit), and the site rebuilds automatically within a minute or two.

---

## Step-by-step: editing text on GitHub

1. Go to the repository on GitHub.
2. Click into `src/content/site/`.
3. Click the file you want to edit (e.g. `home.md`).
4. Click the **pencil icon** (Edit this file) in the top-right of the file view.
5. Make your changes.
6. Scroll to the bottom, write a short note in the "Commit changes" box (e.g. *"Update hero heading"*), and click **Commit changes**.

The site will rebuild and go live in about 60–90 seconds.

---

## The content files and what they control

| File | What it controls |
|---|---|
| `home.md` | The whole home page: hero, the two "starting points", the three difference points, and the closing call-to-action band |
| `how.md` | The **How it works** page — the four program phases. The short version of each phase also appears on the home page |
| `team.md` | The **Founders** page — the intro, both bios, and the "How We Hold the Space" values |
| `faq.md` | All FAQ questions and answers |
| `contact.md` | The introductory-conversation page headings, program details, form button labels, scheduling redirect, and privacy note |
| `blog.md` | The blog listing page heading and intro (the posts themselves live in `src/content/posts/`) |
| `events.md` | The Events page — the list of upcoming and past events (see below) |
| `banner.md` | The wide banner image at the top of the home page (see below) |

### Photos on the page

Anywhere the site shows a photo, the content file has an `image:` line. Put the
file in `public/images/` and point at it, e.g. `image: '/images/social-night.jpg'`.
If you delete the `image:` line, that spot shows a dashed placeholder box with a
short label instead of breaking the layout — handy while you are waiting on a
photo. The label comes from the `image_placeholder:` line.

Always fill in `image_alt:` too — that is the description read aloud to visitors
using a screen reader.

---

## Writing voice

Interior page titles use the shared `BrandHeading.astro` component: forest-green background, pink eyebrow text, cream heading text, and rounded corners. Invitation sections use the shared pink `.cta-band` style with green text and buttons. The palette is defined once through `--color-brand-forest`, `--color-brand-pink`, and `--color-brand-cream` in `global.css`. Keep longer explanatory paragraphs outside the green title banner. Existing content fields remain the source for titles and labels.

The practical example’s optional `practice_tip.subtitle` appears above its heading (currently “Tips for a first date”).

For an example about moving beyond small talk, `example` is the opening question. Optional `followup_example` is the deeper question, emphasized within the paragraph, and `followup_note` adds guidance. `self_share` gives an example of sharing something about yourself. The tip uses regular paragraphs without a surrounding box. Optional `image` and `image_alt` provide its illustration.

The homepage’s “Dating, reimagined” section lives under `reimagined` in `home.md`. Edit `eyebrow`, `heading`, the three `cards` (`heading`, `image`, and `image_alt`), `paragraphs`, and `closing_lines`. The layout uses the brand green, cream, and pink variables from the shared stylesheet. Photos are separate assets; headings, captions, and paragraphs remain real searchable text. This replaces the older problem/support audience cards.

Published blog posts use individual illustrations in `public/images/blog/`. Set each post’s `image` to `/images/blog/filename.webp` and its `image_alt` to a short description of the scene. The same image appears on the blog listing, article page, and social preview. Keep titles and tags in text fields rather than embedding them in the artwork.

The homepage opening keeps its tagline in `hero_heading`, first paragraph in `hero_lead`, and any additional paragraphs in `hero_paragraphs` (one quoted list item per paragraph). Keep location information in the separate `eyebrow` text field; it appears below the introduction.

The Tips page includes a practical example in `blog.md` under `practice_tip`. Its `heading`, `intro`, `example`, `followup`, optional `self_share`, `takeaway`, `link_label`, and `link_url` are all text you can edit. `self_share` adds a second example showing how to share something about yourself. Keep the example useful on its own and use a real internal link for further reading. The homepage links to this example using `tips_link_label` and `tips_link_url` in `home.md`. The homepage uses a short, unnumbered program overview; the full sequence remains on “How it works.” The origin video’s `founder_intro_video_url`, `founder_intro_video_poster`, and `founder_intro_video_caption` now live in `team.md` and appear on the Founders page.

Write as Miri and Nina speaking with one person: use “we,” “us,” and “you.” Use **ConnectEd** as the program name where it helps identify the offering; keep paragraphs focused on the reader’s experience. Prefer familiar language such as “choosing a practice partner together,” “our first group,” and “what it costs.”

Welcome people who are new to dating, hanging back, starting again, or finding that first dates don’t lead further. Offer hope without promising a romantic match or a lasting relationship. Explain how practice over time helps with communication, boundaries, differences, and building connection beyond the first few dates.

Keep costs, eligibility, schedules, coaching arrangements, consent, and the distinction from therapy clear and accurate. Locations and tags should remain visible HTML text. Use **ConnectEd**, with a capital C and E, in public copy.

## The events page

`src/content/site/events.md` controls everything on the **Events** page. Each event is one block in the `events:` list:

```yaml
events:
  - date: '2026-07-31'
    display_date: 'July 31, 2026'
    time: '6:00–8:00 PM'
    name: 'FIKA launching event'
    location: 'FIKA, Seattle'
    body: "Join us to meet the founders and hear how the program works."
    perks:
      - strong: 'Free ticket'
        text: "get on our list and we'll send yours"
    link_label: 'RSVP'
    link_url: 'https://example.com/rsvp'
```

| Field | What it does |
|---|---|
| `date` | **Required.** Always `YYYY-MM-DD`. The site uses this to sort events and to decide what is upcoming vs. past — it is not what visitors see. |
| `display_date` | What visitors actually see, written however you like (`'July 31, 2026'`). |
| `time` | Optional, e.g. `'6:00–8:00 PM'`. Leave as `''` to omit. |
| `name` | **Required.** The event name. |
| `location` | Venue or city. Leave as `''` to omit. |
| `body` | A short paragraph about the event. |
| `perks` | Optional bullet list of what attendees get. Each bullet has a `strong:` part (shown in bold) and a `text:` part. |
| `image` / `image_alt` | Optional photo shown above the event details. Upload the file to `public/images/` and write the path as `/images/your-file.jpg`. `image_alt` describes the picture for screen readers. |
| `link_label` / `link_url` | Optional button, e.g. an RSVP or ticket link. Both must be filled in for the button to appear. |

Events whose `date` has passed move to a **Past events** section at the bottom of the page automatically — you don't have to delete them. To remove one entirely, delete its whole block (the `- date:` line and every indented line under it).

Dates follow Pacific time. The homepage shows only current/upcoming events and hides its event section and upcoming-event button when there are none. The browser rechecks dates when the page opens, every minute, and when returning to the tab, so events expire even between site builds. Past events retain their names, dates, locations, and images without registration buttons.

Keep locations and tags in the text fields even when they also appear in artwork. The homepage and Events page render each event's `location` as selectable, searchable text. The homepage's `eyebrow` location line appears below the main introduction as plain text.

If there are no upcoming events, the page shows the `events_empty_note` text instead.

---

## The home page banner

`src/content/site/banner.md` controls a wide banner image at the very top of the **home page only**.

```yaml
enabled: true
banner_image: '/images/fika-banner.png'
banner_image_mobile: ''
banner_alt: 'Fika Launch Party, July 31, 2026 — come meet Miri and Nina in person.'
banner_link_url: 'https://luma.com/itloxxxw'
banner_dismissible: false
banner_start: ''
banner_end: '2026-07-31'
```

| Field | What it does |
|---|---|
| `enabled` | `true` shows the banner, `false` hides it. No quotes around the word. |
| `banner_image` | The artwork. Upload the file to `public/images/`, then write the path as `/images/your-file.png`. It stretches to the full width of the screen, so use a wide image. |
| `banner_image_mobile` | Optional second file used on screens 640px and narrower. A wide banner shrinks to unreadable text on a phone — a taller, squarer version fixes that. Recommended size: **1200 × 800 pixels** (a 3:2 rectangle). Leave as `''` to use the same image everywhere. |
| `banner_mobile_ratio` | The shape of the mobile image, written as `'width / height'` — e.g. `'3 / 2'` for a 1200 × 800 image, `'2 / 1'` for 1200 × 600. Must match the file you uploaded, or it will be cropped. Defaults to `'3 / 2'`. |
| `banner_alt` | Describes the banner for screen readers and for people who block images. Write out whatever the banner says, including the date and the button text. |
| `banner_link_url` | Where clicking the banner goes. External addresses open in a new tab. Leave as `''` to make it non-clickable. |
| `banner_dismissible` | `true` adds a × in the corner. It stays closed for that visitor until you change `banner_image`. |
| `banner_start` / `banner_end` | Optional dates in `YYYY-MM-DD` form. The banner only shows inside that window. Leave as `''` to always show. |

**To take the banner down**, set `enabled: false`. (An expired `banner_end` also hides it automatically.)

---

## Understanding the file format

Each file has two parts separated by `---` lines.

```
---
title: "Page title here"
hero_heading: "Your heading text here"
---
```

Everything between the two `---` lines is **frontmatter** — structured fields the site reads. Everything after the second `---` is body text (not used on most pages, safe to leave blank).

### Rules for editing frontmatter

- Keep each value inside its quotes: `"like this"`.
- Don't change the field names (the part before the colon). Only change the values.
- Em dashes (—) and apostrophes are fine to use directly.
- To use a quote mark inside a value, use a curly/smart quote (`"`) or escape it with a backslash: `\"`.

### Editing lists

Some fields are lists of items. They look like this:

```yaml
faqs:
  - question: "Is Connected PNW therapy?"
    answer: "No. It is a structured, skills-based program."
  - question: "What is paired practice?"
    answer: "Participants are paired with another participant..."
```

To **edit** an item: change the text after `question:` or `answer:`.

To **add** a new item: copy an existing `- question:` / `answer:` block, paste it at the end of the list, and update the text. Make sure the indentation (the spaces at the start of each line) matches the other items exactly.

To **remove** an item: delete its two lines (`- question:` and `answer:`).

---

## Blog posts

Blog posts live in `src/content/posts/` — one Markdown file per post. Unlike the site content files, the text after the frontmatter **is** the post body, written in Markdown.

### Adding a post

1. On GitHub, navigate to `src/content/posts/`.
2. Click **Add file → Create new file**.
3. Name it something URL-friendly ending in `.md`, e.g. `understanding-your-dating-patterns.md`. The filename becomes the post's URL: `/blog/understanding-your-dating-patterns/`.
4. Add frontmatter and body, e.g.:

   ```markdown
   ---
   title: "Understanding Your Dating Patterns"
   description: "A short one- or two-sentence summary shown on the blog listing page."
   date: 2026-07-06
   author: "Connected PNW"
   draft: false
   ---

   Your post content goes here, written in Markdown. Use blank lines between
   paragraphs, `## Heading` for subheadings, and `- item` for bullet lists.
   ```

5. Commit the file. If `draft: false`, it goes live on the next build (~60–90 seconds). Set `draft: true` to keep working on a post without publishing it — draft posts never appear in the production listing, post pages, or the RSS feed.

See `src/content/posts/welcome-to-the-connected-pnw-blog.md` for a working example (it's a draft, so it won't appear on the live site).

#### Cover image (optional)

Posts don't need a photo to look finished — if you leave `image` out of the frontmatter, the post automatically gets a branded placeholder cover (a soft gradient with the Connected PNW heart mark), on both the blog listing and the post page. This is the default and it's fine to leave every post this way.

If you do have a real photo for a post, upload it to `public/images/` (see "Adding or changing images" below) and add it to the frontmatter:

```yaml
image: "/images/my-post-photo.jpg"
```

A real photo replaces the placeholder everywhere that post appears, and is also used as its social-share (Open Graph) image.

### Editing a post

Open the post's `.md` file in `src/content/posts/`, click the pencil icon, change the frontmatter and/or body text, and commit — same as any other content file.

### Removing a post

- **Take it down but keep the text**: set `draft: true` in the frontmatter and commit. The post immediately drops out of the listing, its own page, and the RSS feed, but the file (and the writing) stays in the repo for later.
- **Delete it permanently**: open the post's file on GitHub, click the trash-can icon (top-right of the file view), and commit the deletion.

---

## Adding or changing images

Images are stored in the `public/images/` folder.

### To add a new image

1. On GitHub, navigate to `public/images/`.
2. Click **Add file → Upload files**.
3. Upload your image. Use a descriptive filename with no spaces (e.g. `group-session-photo.jpg`).
4. Commit the upload.

To use the image on a page, a developer needs to add it to the relevant `.astro` page file. Add a note in the content file or contact your developer with the filename.

### Image guidelines

- Use `.jpg` for photos, `.png` for graphics with transparency, `.svg` for logos and icons.
- Resize photos to no wider than **2000px** before uploading — large files slow the site.
- Aim for files under **400 KB**. Tools like [Squoosh](https://squoosh.app) can compress images for free.
- Use descriptive filenames: `facilitator-headshot.jpg`, not `IMG_4823.jpg`.

---

## Changing colors

The site's colors are defined in one place: `src/styles/global.css`, at the very top of the file under `:root {`.

The main colors:

| Variable | What it affects | Default value |
|---|---|---|
| `--color-primary` | Buttons, links, accents, dot colors | `#01696f` (teal) |
| `--color-primary-hover` | Button hover state | `#0c4e54` (darker teal) |
| `--color-primary-highlight` | Light teal backgrounds (eyebrow, timeline numbers) | `#d9eceb` |
| `--color-bg` | Page background | `#f7f6f2` (warm off-white) |
| `--color-text` | Body text | `#28251d` (near-black) |
| `--color-text-muted` | Secondary/muted text | `#6d6a63` (warm grey) |

To change a color, edit the hex value on that line. The dark mode equivalents are just below in the `[data-theme="dark"]` block — update both if you want the change to apply in both modes.

---

## Changing fonts

Fonts are loaded at the top of `src/layouts/Base.astro` via this line:

```html
<link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&f[]=zodiak@400,700&display=swap" rel="stylesheet" />
```

- **Zodiak** is the display/heading font.
- **Satoshi** is the body font.

To swap fonts, replace the font names in that URL with others from [fontshare.com](https://www.fontshare.com), then update the `--font-display` and `--font-body` variables in `global.css` to match.

---

## Editing via the GitHub API (for AI agents)

Everything above describes the GitHub web UI. An AI agent — including one running on a different machine — can make the same edits programmatically through the **GitHub Contents API**, since the site is static and every push to `main` triggers an automatic build + deploy (`.github/workflows/deploy.yml`). No extra infrastructure is needed; this applies to any file under `src/content/` (site pages or blog posts), not just blog posts.

Set up once: create a **fine-grained GitHub PAT** scoped to just this repo (`guyarie/connectedpnw`) with `Contents: Read and write` permission — nothing broader. Give it to the agent as `$GITHUB_TOKEN`.

### Create a new file (e.g. a new blog post)

```bash
curl -X PUT \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/repos/guyarie/connectedpnw/contents/src/content/posts/my-new-post.md \
  -d '{
    "message": "Add blog post: My New Post",
    "content": "'"$(base64 -w0 my-new-post.md)"'",
    "branch": "main"
  }'
```

Or with `gh`:

```bash
gh api -X PUT repos/guyarie/connectedpnw/contents/src/content/posts/my-new-post.md \
  -f message="Add blog post: My New Post" \
  -f content="$(base64 -w0 my-new-post.md)" \
  -f branch=main
```

### Edit an existing file

Same `PUT` call as above, but GitHub requires the file's current `sha` to confirm you're updating (not accidentally overwriting someone else's change). Fetch it first:

```bash
sha=$(gh api repos/guyarie/connectedpnw/contents/src/content/posts/my-new-post.md --jq .sha)

gh api -X PUT repos/guyarie/connectedpnw/contents/src/content/posts/my-new-post.md \
  -f message="Update blog post: My New Post" \
  -f content="$(base64 -w0 my-new-post.md)" \
  -f sha="$sha" \
  -f branch=main
```

To unpublish without deleting, this is just an edit that changes `draft: false` to `draft: true` in the frontmatter.

### Delete a file

Also needs the current `sha`:

```bash
sha=$(gh api repos/guyarie/connectedpnw/contents/src/content/posts/my-new-post.md --jq .sha)

gh api -X DELETE repos/guyarie/connectedpnw/contents/src/content/posts/my-new-post.md \
  -f message="Remove blog post: My New Post" \
  -f sha="$sha" \
  -f branch=main
```

### Notes

- Pushing straight to `main` deploys immediately once the file lands. For a review step before anything goes live, have the agent push to a branch and open a PR (`gh pr create`) instead of writing directly to `main`; merge it once the change is checked.
- For blog posts, the agent needs valid frontmatter matching the `posts` schema (`title`, `description`, `date`, `author`, `draft`, optional `image`/`tags`) plus a Markdown body — see "Adding a post" above for the shape. No build step or local checkout is required on the agent's end.
- Keep `draft: true` as the default in agent-authored posts so publishing is a separate, deliberate step.

---

## What to ask a developer to do

Some changes are quick for a developer but risky to do without code knowledge:

- Adding a photo to a specific section of a page
- Changing the layout of a section (e.g. 3 columns → 2 columns)
- Adding a new section or page
- Changing navigation links
- Connecting the contact form to a Formspree account (one-time setup — update `contact_form_action` in `contact.md`)
- Changing spacing, font sizes, or border styles

When asking, be specific: *"Add the photo `group-session-photo.jpg` below the hero heading on the home page"* is faster to act on than *"add a photo somewhere."*

### Introductory conversation form

In `src/content/site/contact.md`, `section_heading` sets the page heading and `title` sets the introductory-conversation title. `section_intro` explains the free 20-minute conversation. `contact_program_details` and `contact_commitment` appear below the direct booking action; keep the cohort and 5–6 month duration consistent with `home.md`, `how.md`, `team.md`, and `faq.md`. Pricing appears below the program details in `how.md` and in the FAQ investment entry. Keep those amounts and inclusions consistent; keep pricing out of hero sections and scheduling CTAs.

`contact_button_label` is the submit button text; `contact_sending_label` appears while sending; `contact_error_message` appears if delivery fails. `contact_subject` is the founders’ notification subject. `contact_nav_label` supplies the header/footer link and `cta_label` supplies the events/blog button.

`contact_redirect_url` is `https://tidycal.com/team/connectedpnw/intro-call`. Scheduling CTAs open this calendar directly. `/contact` offers the same booking link and an optional question form; form delivery is independent of booking. Formspree receives questions, and MailerLite receives existing subscriber fields only when visitors explicitly opt in to email updates.

`contact_phone` is the phone number shown site-wide in the footer (as a tap-to-call link). Leave it blank to hide it.

### Event RSVP page (`/rsvp`)

`src/content/site/rsvp.md` controls the RSVP page for the current free event (first name, last name and email, all required). `kicker`, `section_heading`, `title` and `section_intro` set the top of the page; `rsvp_details` is the bullet list above the form (same `strong:` / `text:` format as event perks). Submissions go to the same Formspree inbox as the introductory-conversation form, with the subject set by `contact_subject` and the event name (`title`) included in each submission. `rsvp_success_heading` / `rsvp_success_body` replace the form after a successful RSVP. To reuse the page for a new event, update these fields and point that event's `link_url` in `events.md` at `/rsvp`.

## Homepage founders, program timeline, and FAQ groups

In home.md, founder_intro_heading and founder_intro_paragraphs control the section after the differentiator and before the program overview. founder_intro_link_label and founder_intro_link_url control the founders link. founder_intro_image, founder_intro_image_alt, and founder_intro_image_caption control the linked photo and caption. founder_intro_video_url points to the video in public/videos, founder_intro_video_poster sets its preview image, and founder_intro_video_caption sets its caption and accessible label. The photo and video appear side by side on larger screens and stack on phones. Leave founder_intro_video_url blank to show only the photo. Videos use playback controls and do not autoplay.

In how.md, timeline_heading and timeline_steps control the visible four-step timeline. Keep timeline_steps (heading and body) synchronized with the four phases; headings link to each detailed phase. The previous JPEG asset is retained but no longer displayed. list_footnote supports blank-line-separated paragraphs, with its first paragraph displayed as a subheading when multiple paragraphs are supplied. Set `list_footnote_style: "box"` on a phase to show its footnote as a boxed aside beside the image (used for “What might a week at Connected look like?”).

In faq.md, each question retains its question and answer fields. The optional category groups questions in first-appearance order. comparison_headings contains two column headings; comparison_rows contains is and is_not text for each comparison row.

The contact page section_intro can use a YAML block scalar with blank lines between paragraphs.

## Introductory conversations and four program steps (November 2026)

- All program copy remains in `src/content/site/*.md`. `how.md` now has four phases, shared with the homepage. `timeline_steps` supplies the linked four-step overview. Keep their headings and order aligned with `phases`. The old timeline image is retained in public assets but no longer displayed.
- `how.md`: `value_heading`, `value_intro`, and `value_note` control the price/inclusions section below the full program.
- `how.md`: `benefit_heading` and `benefit_body` control the Perks at Work discount note within that section. Keep the matching FAQ answer consistent. Discount amount and redemption terms have not been specified. The note has no external link because the correct offer-access path has not been confirmed.
- `contact.md`: `contact_redirect_url` is the direct booking destination used by navigation, the contact page, and the “Meet Miri or Nina” card at the bottom of the Home, How it works, Founders, FAQ and Tips pages (the card alternates Miri’s and Nina’s photo from page to page). Its `cta_label` and `contact_redirect_url` also supply the scheduling button on the How it works and FAQ pages, so `actions` in `how.md` and `faq.md` hold only the extra buttons. Scheduling buttons in `home.md` have their own `*_url` fields (the `cta_*` fields in `team.md` are no longer shown) and must use the same destination. If `contact_phone` is blank, the contact page shows `scheduling_fallback_no_phone` instead of `scheduling_fallback`.
- `scheduling_note`, `scheduling_fallback`, and `events_cta_label` explain direct booking and the alternative event route. `form_heading`, `form_intro`, `contact_success_message`, and `marketing_consent_label` control the optional question form. The form no longer gates booking. Marketing subscription requires the optional consent checkbox. Existing event registration integrations are unchanged.
- The founder photo and video still use the existing `founder_intro_*` fields in `home.md`. Leave the video URL blank until a file is ready; the photo remains. Add captions or a transcript when replacing the introduction video.
- Event sorting is evaluated at build time. Rebuild after event dates pass, or add a separately approved daily rebuild, so the static listings remain current.
- Publishing requires Miri and Nina’s approval.
