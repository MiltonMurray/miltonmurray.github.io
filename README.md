# miltonmurray.github.io

Personal site and blog of Milton Murray, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Edit content

- Edit posts, case studies and site settings at https://app.pagescms.org (configured by `.pages.yml`).
- Editable text lives in `src/data/` (hero, about, connect, site). Empty values are hidden.
- Blog posts: add a Markdown file to `src/content/blog/`. The file name becomes the URL slug.
- Case studies: add a Markdown file to `src/content/work/`.
- Set `draft: true` in a file's frontmatter to keep it off the site.

Pushing to `main` builds and deploys the site automatically.
