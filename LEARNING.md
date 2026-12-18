# How this site is built

A guided tour of the Astro build, from Figma to the page. Read it with the code open beside it.

## 1. The big picture

Astro turns files into plain HTML pages when you run `npm run build`. A visitor's browser gets finished HTML and CSS. JavaScript loads only where a page asks for it.

```
Figma file ──► tokens in global.css ──► components ──► layouts ──► pages
                                                          ▲
                                     content files (.mdx) ┘
```

| Layer | Folder | What it is |
|---|---|---|
| Tokens | `src/styles/global.css` | Every color, font, size, and shadow from Figma, as CSS variables |
| Components | `src/components/` | One file per Figma component: Tag, Panel, Case card, and so on |
| Layouts | `src/layouts/` | Page shells: `BaseLayout` (every page) and `CaseStudyLayout` |
| Pages | `src/pages/` | Each file becomes a URL |
| Content | `src/content/` | Case studies and blog posts, written in Markdown or MDX |
| Settings | `src/data/site.ts` | Your name, links, and email in one place |

## 2. Tokens: Figma variables become CSS variables

Open `src/styles/global.css`. Section 2 has two blocks:

```css
:root, [data-theme="day"]  { --color-ink: #0E352F; ... }
[data-theme="night"]       { --color-ink: #F1FAF5; ... }
```

The names match the Figma collection "Brand color." Day is the default. When `<html>` gets `data-theme="night"`, every variable switches at once. No component needs to know which theme is on.

Section 3 hands those variables to Tailwind:

```css
@theme inline { --color-ink: var(--color-ink); ... }
```

That line creates utilities like `text-ink`, `bg-paper`, and `border-rule`. "inline" means the utility points at the live variable, so it follows the theme.

**Contrast fixes live here, not in components.** Figma's day colors failed WCAG AA in three places. The fix is two new tokens (`tag`, `tag-ink`) and new day values for `card-ink-2` and `card-muted`. The comment above the tokens lists every ratio. Because the fix is in the tokens, every tag and every card got it at once.

## 3. Type styles: one class per Figma text style

Section 5 of `global.css` has classes like `.t-h1`, `.t-label`, and `.t-case-prose`. Each one copies a Figma text style: size, weight, line height, and letter spacing. In a component you write `class="t-label text-muted"`: the type style and the color token.

## 4. Components: one Figma component, one file

Open `src/components/MetaItem.astro`. Every `.astro` file has two parts:

```astro
---
// 1. The "fence": JavaScript that runs at BUILD time
const { label, value } = Astro.props;
---
<!-- 2. HTML with {expressions} -->
<p class="t-label text-muted">{label}</p>
<p class="t-small text-ink">{value}</p>
```

Props work like React props. `<slot />` works like React's `children`.

Map from Figma to code:

| Figma component | File |
|---|---|
| Site nav (Desktop, Mobile) | `SiteNav.astro` |
| Theme toggle | `ThemeToggle.jsx` (React) |
| Site footer | `SiteFooter.astro` |
| Link (Default, Back) | `ArrowLink.astro` |
| Tag | `Tag.astro` |
| Meta item | `MetaItem.astro` |
| Panel (Facts) | `Panel.astro` |
| Section heading | `SectionHeading.astro` |
| Case card | `CaseCard.astro` |
| Device mockup | `DeviceMockup.astro` |
| Figure | `Figure.astro` |
| Interview quote | `InterviewQuote.astro` |
| Pull quote | `PullQuote.astro` |
| Stat | `Stat.astro` + `StatRow.astro` |
| Tradeoff | `Tradeoff.astro` |
| TOC item | inside `CaseStudyLayout.astro` |

Icons (moon, sun, menu, hand-drawn line, browser bar) were exported from Figma as SVG and pasted inline, with `currentColor` or token colors so they follow the theme.

## 5. Islands: the one place React runs

Only the theme toggle is React. In `SiteNav.astro`:

```astro
<ThemeToggle client:load />
```

Without `client:load`, Astro would render the button to HTML and ship no JavaScript, so the click would do nothing. With it, Astro sends React for that one component. That is an "island": a small interactive part in a page of static HTML.

Everything else that moves uses short plain `<script>` tags: the mobile menu, the lightbox, reveal on scroll, and the side menu highlight. They are a few lines each and need no framework.

**A tradeoff to know:** React adds about 70 KB (gzip-compressed, measured from the build) for one button. A plain script would be under 1 KB. React is here because the site promises "Astro with React islands," and because it is a good way to learn the pattern. If you add a richer interactive piece later (a chart, a filter), it can reuse the same React that is already loading.

**No flash of the wrong theme:** a tiny inline script in `BaseLayout.astro` reads your saved choice before the page paints. React then catches up.

## 6. Content collections: case studies are data

`src/content.config.ts` is a contract. It says every case study must have a `title`, `subtitle`, `role`, and so on. If a file breaks the contract, the build stops and names the file and the field.

A case study file has two parts:

```mdx
---
title: "Scaling the Boeing Training Solutions Design System"
card:
  color: yellow
  device: desktop
  ...
---
import Figure from "../../components/Figure.astro";

## Context: A thriving product ecosystem with invisible cracks

Plain Markdown paragraphs...

<Figure images={[{ src: componentAudit, alt: "...", caption: "..." }]} />
```

- The block between `---` lines is front matter. It feeds the hero, the fact strip, and the home page card.
- The body is MDX: Markdown that can also use components.
- **Heading convention:** `## Eyebrow: Heading` renders the eyebrow label over the heading. The side menu uses the eyebrow as its label. That logic is in `CaseH2.astro`, connected in `src/pages/projects/[slug].astro`.

## 7. Pages and routing: files are URLs

| File | URL |
|---|---|
| `src/pages/index.astro` | `/` |
| `src/pages/blog/index.astro` | `/blog/` |
| `src/pages/projects/[slug].astro` | `/projects/design-systems/`, `/projects/gay-city/`, ... |
| `src/pages/404.astro` | any missing page |

`[slug].astro` is a template. Its `getStaticPaths()` function lists every case study, and Astro writes one real HTML file for each. That is why direct links now work on GitHub Pages.

## 8. Drafts

Set `draft: true` in a file's front matter. It shows when you run `npm run dev` and stays off the live site when you run `npm run build`. The rule lives in `src/lib/content.ts`. Both Niche case studies are drafts.

## 9. Images

Images in `src/assets/` go through Astro's `<Image>` component. At build time Astro makes smaller WebP copies at several widths, and the browser picks the right one. A 5 MB PNG becomes a 60 KB WebP on a phone.

## 10. Try these to learn

1. **Change a token.** In `global.css`, change `--color-card-yellow` in the day block. Save. Every yellow card changes.
2. **Add a stat.** In `design-systems.mdx`, add a fifth `<Stat number="..." label="..." />` inside `<StatRow>`.
3. **Break the contract on purpose.** Delete `role:` from a case study's front matter. Read the error, then put it back.
4. **Make a new component.** Copy `Tag.astro` to `Badge.astro`, change its colors to `bg-mint text-ink`, and use it on the home page.
5. **Publish a draft.** Change a Niche file to `draft: false` and run `npm run build`. Look in `dist/projects/`.
