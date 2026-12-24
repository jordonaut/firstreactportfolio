# jordankgreen.com

The portfolio, built in [Astro](https://docs.astro.build/) with Tailwind CSS v4. HTML and CSS are the base; two small scripts add extras. The design system comes from the Figma file "jordankgreen.com Landing Page Options."

## Run it

```sh
npm install
npm run dev       # local site at http://localhost:4321
npm run build     # builds the static site into dist/
npm run preview   # serves dist/ so you can check the real build
```

## Where things live

```
src/
  styles/global.css        Figma tokens (day and night), type styles
  styles/palettes.css      The other color palettes, for the color changer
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

The Writing and RSS links stay hidden on the built site until one post has `draft: false`. They do show in `npm run dev`, because drafts show there.

## Astro in one minute

- An `.astro` file has two parts. Code between the `---` fences runs once, at build time. Below the fences is HTML with `{expressions}`.
- HTML and CSS are the base. Every page must work with JavaScript off. The only scripts are `public/js/theme.js` (day/night switch, color changer, and closing the menu) and `src/components/fun-facts/fun-facts.js` (fun facts in the menu and on the homepage). There is no React and no `client:*`.
- The built pages carry a `script-src 'self'` rule, so the browser blocks inline scripts and scripts from other sites.
- To change the fun facts, edit `src/components/fun-facts/fun-facts.md`. Each line that starts with a dash is one fact.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.
