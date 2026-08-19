# Quiet Astro Blog

Small, static Astro blog template for writings and photography.

## Use this repository as a template

1. On GitHub, choose **Use this template → Create a new repository**.
2. Clone the new repository.
3. Install Node.js 22.12 or newer and run with pnpm:

   ```sh
   pnpm install
   pnpm dev
   ```

4. Edit `src/site.config.ts` before publishing. At minimum, replace `url`, `name`, `author`, `description`, and `intro`.
5. Delete or rewrite the sample post and gallery images.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Astro's development server |
| `npm run check` | Validate Astro, content, and TypeScript files |
| `npm run build` | Build the static site into `dist/` |
| `npm run validate` | Run checks followed by a production build |
| `npm run verify` | Validate, build, and check generated routes/internal links |
| `npm run preview` | Preview the production build locally |

## Write a Markdown post

Create a `.md` file in `src/content/posts/`. Its filename becomes the URL below `/posts/`.

```md
---
title: "A useful title"
description: "One sentence used in page metadata."
publishDate: 2026-03-12
tags: [notes, design]
draft: false
---

Start writing here.
```

The schema is defined in `src/content.config.ts`. `updatedDate`, `draft`, and `tags` are optional. Drafts appear during development and are excluded from production builds.

## Add an image to an MDX post

Use `.mdx` when an article needs an Astro component. `src/content/posts/showcase.mdx` demonstrates Astro's optimized image component:

```mdx
import { Image } from "astro:assets";
import photo from "../../assets/posts/photo.jpg";

<figure>
  <Image src={photo} alt="A useful description" />
  <figcaption>A short caption.</figcaption>
</figure>
```

Keep article images in `src/assets/posts/` so Astro can inspect and optimize them.

## Add photographs

The dark gallery is implemented directly in `src/pages/photos.astro`. Source images live in `src/assets/photos/` so Astro can inspect and optimize them.

1. Add a JPG, PNG, or WebP image to `src/assets/photos/`.
2. Import it near the top of `src/pages/photos.astro`.
3. Add an entry to the `photos` array with `src`, descriptive `alt` text, and a short `caption`.
4. Remove the sample images when your own gallery is ready.

Astro creates responsive AVIF/WebP thumbnails. Selecting a thumbnail opens the original in an accessible native dialog. The viewer supports Escape, backdrop/image click, focus restoration, and reduced-motion preferences.

## Customize the design

- Site identity and navigation: `src/site.config.ts`
- Typography, colors, prose, home, and article layout: `src/styles/global.css`
- Shared metadata/document shell: `src/layouts/BaseLayout.astro`
- Article header and byline: `src/layouts/PostLayout.astro`
- Full-width gallery shell: `src/layouts/PhotosLayout.astro`
- Homepage post list: `src/pages/index.astro`
- Not-found page: `src/pages/404.astro`

The fonts are installed through `@fontsource`, so the production site does not depend on Google Fonts or another font CDN.
