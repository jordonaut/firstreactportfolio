---
title: "Sample post: how this blog works"
description: "A placeholder that shows the format for blog posts. Replace or delete it before launch."
pubDate: 2026-12-13
tags: ["Meta"]
draft: false
---

This is a placeholder post. It shows how a post file works. Delete it or set `draft: true` before the site goes live.

## Where posts live

Each post is one Markdown file in `src/content/blog/`. The file name becomes the URL. This file is `sample-post.md`, so its address is `/blog/sample-post/`.

## The front matter

The block at the top of the file, between the `---` lines, holds the post's details:

```yaml
title: "Your post title"
description: "One or two sentences for the blog list and link previews."
pubDate: 2026-12-13
tags: ["Design", "Research"]
draft: true
```

If a required field is missing, the build stops and tells you which file and which field. This check comes from the schema in `src/content.config.ts`.

## Drafts

Set `draft: true` to keep a post off the site. Set it to `false` when the post is ready.

## Writing in Obsidian

You can draft in Obsidian and copy the file here. Use standard Markdown links, like `[text](https://example.com)`. Obsidian `[[wikilinks]]` will not turn into links.

## Using components

Rename the file to `.mdx` to use components inside a post, the same way the case studies use `<PullQuote>` and `<Gallery>`.
