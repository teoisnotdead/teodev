# teodev.cl

Alfredo Saavedra's personal blog, in Spanish. Built with [Astro](https://astro.build), Tailwind and TypeScript.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # writes the site to dist/ and builds the search index
pnpm preview   # serves what was built
pnpm check     # types, inside .astro files too
```

Search uses [Pagefind](https://pagefind.app), which reads the built site. With `pnpm dev`, it searches the last build.

## Writing a post

One file in `src/content/posts/`. The file name is the address: `mi-articulo.md` becomes `/posts/mi-articulo/`.

```md
---
title: Mi artículo
description: Una línea que se ve en la lista.
date: 2026-12-31
---

El texto, en Markdown.
```

With the `.mdx` extension it can include videos: import `@/components/YouTube.astro` and write `<YouTube id="..." title="..." />`. Images and GIFs go next to the post, with a relative path.

`<Placeholder>` marks what is still to be written: if any is left, the production build stops.
