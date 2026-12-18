# jordankgreen.com

The portfolio, built in [Astro](https://docs.astro.build/) with one React island (the theme toggle) and Tailwind CSS v4. The design system comes from the Figma file "jordankgreen.com Landing Page Options."

## Run it

```sh
npm install
npm run dev       # local site at http://localhost:4321
npm run build     # builds the static site into dist/
npm run preview   # serves dist/ so you can check the real build
```

## Where things live

See [LEARNING.md](LEARNING.md) for a full tour: tokens, components, islands, content collections, and routing.

```
src/
  styles/global.css        Figma tokens (day and night), type styles
  data/site.ts             Name, email, LinkedIn, résumé link
  content.config.ts        The rules each case study and post must follow
  content/projects/*.mdx   Case studies (file name = URL)
  content/blog/*.md        Blog posts
  components/              One file per Figma component
  layouts/                 BaseLayout (every page), CaseStudyLayout
  pages/                   Each file is a URL
public/                    Fonts and CNAME, copied as-is
```

## Add a case study

1. Put its images in `src/assets/projects/<name>/`.
2. Copy an existing `.mdx` file in `src/content/projects/` and rename it. The file name becomes the URL.
3. Edit the front matter. Add a `card:` block to show it on the home page.
4. Write the body. Use `## Eyebrow: Heading` for each section; the side menu is built from those.
5. Set `draft: true` while you work. Drafts show in `npm run dev` only.

## Add a blog post

Create `src/content/blog/<name>.md`. Copy the front matter from `sample-post.md`. Set `draft: true` until it is ready.

## Astro in one minute

- An `.astro` file has two parts. Code between the `---` fences runs once, at build time. Below the fences is HTML with `{expressions}`.
- Pages ship no JavaScript unless you ask for it. `<ThemeToggle client:load />` tells Astro to load React for that one component as the page loads. Without `client:*`, a React component renders to plain HTML only.
- Small behaviors (lightbox, reveal on scroll, section highlight) use short `<script>` tags instead of React.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. Before the first deploy, change the repo's Settings > Pages > Source to **GitHub Actions**. The current site uses the `gh-pages` branch, so this is a one-time switch at merge time.
