---
title: Posts
description: Writing a post, its fields, the covers the theme draws, tags, comments and the reading bar.
group: Content
order: 2
---

Posts are `.md` or `.mdx` files in `src/content/blog/<language>/`. The file name is the address: `src/content/blog/en/my-post.md` is `/blog/my-post/`.

## The fields

```yaml
---
title: My first post
description: One sentence for the card, the page and search engines.
publishedAt: 2026-11-29
author: Your name
tags: ['Astro', 'Design']
category: writing
cover: first post
icon: pen-line
---
```

Besides Velocity's fields (`title`, `description`, `publishedAt`, `updatedAt`, `author`, `tags`, `image`, `imageAlt`, `featured`, `draft`), a post takes:

| Field | What it does |
|-------|--------------|
| `category` | `product` (the default), `engineering` or `writing`. It's shown on the card and above the title, and it sets where the lime glow sits on the drawn cover: product at the foot, engineering at the bottom left, writing at the top right. |
| `cover` | The word on the drawn cover. Without it, the category's name. |
| `icon` | The icon above that word: a [Lucide](https://lucide.dev/icons) name, or a brand mark such as `brand-astro`. Without it, the category's: `sparkles`, `code-xml` or `pen-line`. |
| `comments` | `false` hides the comments on this post. |

## The covers

Without an `image`, the theme draws a post's cover (`src/components/fx/ProjectCover.astro`): a near-black ground with a soft lime glow, a fine grid of lines and four corner marks, the icon in lime and the word in large type. It's the same in light and dark mode, and the icon and word scale with the cover's width. With an `image`, the card and the post show that picture instead.

## The blog pages

The blog shows the featured posts first, then the others, twelve to a page. Each tag has its own page, `/blog/tag/<tag>/`. The blog has an RSS feed at `/rss.xml`.

A post's page starts with the breadcrumbs and the cover, then the category, the date and the reading time, the title, the description and the author. Beside the text is its table of contents (above it on a narrower screen, from two headings up). Under the text come the tags, the way back to the blog, the newsletter signup, the comments, related posts (those that share a tag with it, up to three) and the closing band. Beside the way back to the blog are the share buttons, Velocity's own (`src/components/blog/ShareButtons.astro`): X, LinkedIn and copy the link. They store nothing.

The reading bar along the top of a post is `readingProgress` in the settings.

The demo's posts describe the theme. The closing band on the blog and under each post links to the guide at `/blog/getting-started-with-astro-lumetric/`; replace the posts with your own, and point that link in `src/views/BlogIndexView.astro` and `src/layouts/BlogLayout.astro` at a post of yours.

## Comments

`comments` in `src/config/theme.config.mjs` turns them on, from Giscus (on GitHub Discussions) or Artalk (on your own server):

```js
comments: {
  enabled: true,
  provider: 'giscus',
  giscus: { repo: 'you/your-repo', repoId: '…', category: 'Comments', categoryId: '…' },
},
```

The values for Giscus come from [giscus.app](https://giscus.app); for Artalk, `server` is your server's address and `site` the site's name in Artalk. Nothing shows until the chosen provider's values are filled in. The comments load when a reader comes near them, and the page's security policy lets in that provider's address only. With comments on, the privacy page adds a section about the provider.
