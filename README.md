# Kan Ouivirach

Personal site for Kan Ouivirach, published at <https://zkan.github.io>.

The visual system is cream and olive. Tokens live in `src/styles/global.css`, and the pages use those custom properties only. IBM Plex Sans Thai and IBM Plex Mono are self-hosted with `@fontsource`, so the built pages do not request a third-party font host. IBM Plex Sans Thai is the face for headings, body, nav, buttons, and the footer. IBM Plex Mono is only for the small uppercase eyebrow labels.

There is no dark mode. The cream, butter, and olive palette is a light system.

Built with [Astro](https://astro.build/).

## Run locally

Node.js 22.23.4 or newer. `.nvmrc` pins `22.23.4`, the minimum this version of Astro requires.

```bash
npm ci
npm run dev
```

Open <http://localhost:4321>. `npm run check` type-checks the project. `npm run build` writes the static site to `dist/`.

## Add a post

Add a `.md` file under `src/content/posts`. MDX (`.mdx`) works the same way.

```md
---
title: Post title
description: One sentence summary.
pubDate: 2026-10-27
tags:
  - optional
draft: false
lang: en
---

Write the post here.
```

`title` and `pubDate` are required. `description`, `tags`, `draft`, `url`, and `lang` (`th` or `en`) are optional. Set `draft: true` to hide a post from the production build, the post index, and the RSS feed. Drafts still appear while the dev server is running.

Set `url` when the post lives elsewhere, such as Medium. Those entries need no body. The writing lists and the RSS feed link to that URL, and the site does not generate a `/posts/<slug>/` page.

Keep post files directly in `src/content/posts` (no subfolders). The home page lists the three latest.

## Add a talk

Add a `.json` file under `src/content/talks`. Name it so it sorts in the order you want on the homepage (`01-…`, `02-…`, and so on). Save the thumbnail in `src/assets/talks/` and point `thumbnail` at that file.

```json
{
  "title": "Talk title",
  "event": "Event name",
  "url": "https://www.youtube.com/watch?v=VIDEO_ID",
  "youtubeId": "VIDEO_ID",
  "thumbnail": "../../assets/talks/VIDEO_ID.jpg",
  "lang": "en"
}
```

`title`, `event`, `url`, `youtubeId`, and `thumbnail` are required. `date` and `lang` (`th` or `en`) are optional. The home page shows the first six talks in filename order.

The booking link is a placeholder (`mailto:hello@example.com`).

## Intentionally deferred

Two parts of the design are not in this version, until the real inputs exist:

- **Logo strips** (“As seen on” and “Trusted by”). There are no real logos. `--color-placeholder` is reserved for those boxes.
- **Newsletter.** There is no email service. The closing band is a butter-soft panel with “Work with me” and “Get in touch →”, both pointing at the booking mailto. It does not collect an address.

## Deploy

Pushes to `main` build the site with the official [Astro GitHub Action](https://github.com/withastro/action) and deploy that build to GitHub Pages with `actions/deploy-pages`. Pull requests run `astro check` and `astro build` and do not deploy. Both use the Node version in `.nvmrc`.

The feed is at `/rss.xml`. The sitemap is at `/sitemap-index.xml`.

### One-time GitHub setting

In the repository on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.
