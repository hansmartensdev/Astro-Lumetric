---
title: "Writing posts and adding projects"
description: "Where posts and customer stories live in Astro Lumetric, and the fields that control their pages, cards and covers."
publishedAt: 2026-11-24
author: "Hans Martens"
category: product
cover: "posts & projects"
icon: "pen-line"
tags: ["Writing", "Projects"]
locale: en
---

Posts and customer stories are Markdown files. Add a file and the site builds a page for it and a card on the overview.

## A post

Posts live in `src/content/blog/en/`. The file name is the address: `my-first-post.md` becomes `/blog/my-first-post/`.

```md
---
title: "My first post"
description: "One sentence for the card and for search engines."
publishedAt: 2026-12-01
author: "Your Name"
category: product
cover: "first post"
icon: "sparkles"
tags: ["Design"]
---

The text of the post.
```

- `category` is `product` (the default), `engineering` or `writing`. It shows before the date on the post's card and above its title.
- `cover` and `icon` make the cover the theme draws: near-black with a lime glow and a fine grid, the word in large lowercase letters and the icon in lime above it. The icon is any name from [lucide.dev/icons](https://lucide.dev/icons). Without a `cover` the word is the category's name, and without an `icon` the category has its own. The category also moves the glow, so a row of covers doesn't repeat itself.
- `image` (a picture in `src/assets/`) and `imageAlt` show that picture instead of the drawn cover.
- `tags` each get a page, such as `/blog/tag/design/`.
- `featured: true` shows the post large at the top of the blog.
- `updatedAt` tells search engines and share previews the date of a later change.
- `draft: true` keeps a post off the live site; `pnpm dev` still shows it.
- `comments: false` hides the comments under one post, when comments are on in `src/config/theme.config.mjs`.

The headings in a post make the "On this page" list beside it. Beside every post is the share bar, and under it the newsletter signup and the posts that share its tags.

## A customer story

The customer stories at `/customers/` are the `projects` collection; `projects: false` in `src/config/theme.config.mjs` turns them off. They live in `src/content/projects/en/`, and work the same way: `my-shop.md` becomes `/customers/my-shop/`.

```md
---
title: "My shop"
description: "One sentence for the card."
category: shop
year: 2026
client: "The customer's name"
services: ["Funnels", "Cohorts"]
tags: ["Funnels"]
url: "https://example.com"
order: 1
---
```

- `category` is `agency`, `shop` or `software`. It shows as Agency, Online shop or Software before the year, on the story's card and above its title.
- `client`, `year` and `services` are the facts under the title: Customer, Customer since and Uses.
- `url` and `repo` add the buttons "Visit the site" and "View the code"; `urlLabel` gives the first button other words.
- `featured: true` and `order` decide the order: featured first, then lower numbers first.
- `icon` is the icon on the drawn cover, whose word is the story's title. Without it, the category has its own. `tone` moves the cover's glow: `violet` (the default) to the foot, `magenta` to the top right, `emerald` to the bottom left. The names come from Astro Rocket; the cover stays lime.
- A `cover` picture in `src/assets/` replaces the drawn cover, and `gallery` puts pictures and videos at the top of the story's page, to swipe through. A slide is `src` (a picture in `src/assets/`) and `alt`, or `video` (a file in `public/`), `poster` and `alt`.

The demo's stories each have three parts, Before, What changed and The result, but a story's text can take any shape.
