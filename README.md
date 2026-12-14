# jordankgreen.com (Astro prototype)

This branch rebuilds the portfolio in [Astro](https://docs.astro.build/), with React for interactive parts and Tailwind CSS v4 for styles. It is a prototype: only the Gay City case study is ported.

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
  content.config.ts          Rules for each content type (the front matter fields)
  content/
    projects/gay-city.mdx    A case study. File name = URL: /projects/gay-city/
    blog/sample-post.md      A blog post. File name = URL: /blog/sample-post/
  pages/                     Every file here is a page or a page template
    index.astro              Home: intro, work, writing, about
    projects/[slug].astro    Makes one page per file in content/projects/
    blog/index.astro         Blog list
    blog/[slug].astro        Makes one page per file in content/blog/
    rss.xml.js               RSS feed for the blog
    404.astro                Real "not found" page
  layouts/
    BaseLayout.astro         <head>, header, footer, reveal-on-scroll script
    CaseStudyLayout.astro    Case study hero, section nav, image lightbox
  components/
    PaletteSwitcher.jsx      The only React component (an "island")
    Gallery.astro            Images with captions; click to open full size
    PullQuote.astro, FeatureQuote.astro, Section.astro, Stat.astro, TagList.astro
  styles/global.css          Tailwind, Kit Sans, the 8 palettes, long-form text styles
  assets/                    Images. Astro resizes and converts these at build time.
public/                      Copied as-is: fonts, CNAME
```

## Add a case study

1. Put its images in `src/assets/projects/<name>/`.
2. Copy `src/content/projects/gay-city.mdx` to `src/content/projects/<name>.mdx`.
3. Change the front matter and the body. Use `## Heading` for each section; the side nav is built from those.
4. Set `order` to control its place on the home page. Set `draft: true` to hide it.

## Add a blog post

Create `src/content/blog/<name>.md`. Copy the front matter from `sample-post.md`. Set `draft: true` until it is ready. Use `.mdx` instead of `.md` if the post needs components.

## Astro in one minute

- An `.astro` file has two parts. Code between the `---` fences runs once, at build time. Below the fences is HTML with `{expressions}`.
- Pages ship no JavaScript unless you ask for it. `<PaletteSwitcher client:idle />` tells Astro to load React for that one component when the browser is idle. Without `client:*`, a React component renders to plain HTML only.
- Small behaviors (lightbox, reveal on scroll, section highlight) use short `<script>` tags instead of React.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. Before the first deploy, change the repo's Settings > Pages > Source to **GitHub Actions**. The current site uses the `gh-pages` branch, so this is a one-time switch at merge time.
