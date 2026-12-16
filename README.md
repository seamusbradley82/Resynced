# Resynced

An in-universe cyberpunk newswire for a tabletop roleplaying campaign. The site is a static Astro build: every dispatch is a Markdown file, and Astro generates the archive and a separate page for each story.

## Writing a dispatch

Create `src/content/blog/<story-slug>.md` and start with this frontmatter:

```yaml
---
title: "A headline from the city"
description: "A short blurb for the front page and archive."
pubDate: "Dec 16 2089"
category: "UNDERCITY / SIGNAL"
heroImage: "https://example.com/image.jpg"
imageAlt: "A description of the image"
---

Write the story in Markdown below the frontmatter.
```

`title`, `description`, `pubDate`, `category`, `heroImage`, and `imageAlt` are required and validated at build time. `updatedDate` is optional. The hero image URL is used on the front page, archive, and story page; include meaningful alt text.

Posts are sorted by publication date. Their filenames become their URLs, for example `quiet-zone-voice.md` becomes `/blog/quiet-zone-voice/`.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local development server at `localhost:4321` |
| `npm run build` | Generate the static site in `dist/` |
| `npm run preview` | Preview the production build locally |

Before deploying, replace the example `site` URL in `astro.config.mjs` with the public URL so canonical links and the sitemap point to the right place.
