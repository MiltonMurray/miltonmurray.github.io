# miltonmurray.github.io

**[miltonmurray.github.io](https://miltonmurray.github.io)** · Personal site and engineering blog of Milton Murray, backend software engineer.

[![Home page of miltonmurray.github.io](.github/screenshot.jpg)](https://miltonmurray.github.io)

Case studies of backend systems I've built, and writing on backend engineering, distributed systems, and agentic AI.

## Built with

| Area | Choice |
| --- | --- |
| Framework | [Astro](https://astro.build), fully static, with no client framework |
| Type | [Inter](https://rsms.me/inter/) (variable), self-hosted |
| Content | Markdown content collections with typed schemas |
| Editing | [Pages CMS](https://pagescms.org), which commits straight to this repo |
| Hosting | GitHub Pages, deployed by GitHub Actions on every push to `main` |
| Extras | RSS feed, sitemap, Open Graph previews, accessible contrast, reduced-motion support |

## Project structure

```text
src/
  content/blog/    Blog posts (Markdown)
  content/work/    Case studies (Markdown)
  data/            Editable page text: hero, about, connect, site settings
  components/      Header, cards, contact panel, hero background
  layouts/         Shared page layout
  pages/           Routes: home, blog, work, RSS
public/uploads/    Images and files uploaded through the CMS
.pages.yml         Pages CMS configuration
```

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Edit content

- **In the browser:** sign in at [app.pagescms.org](https://app.pagescms.org) to edit posts, case studies, page text and uploads.
- **In code:** add a Markdown file to `src/content/blog/` or `src/content/work/`. The file name becomes the URL.
- **Drafts:** set `draft: true` to keep an entry off the site.

Every push to `main` builds and deploys the site automatically.

## Design settings

Every color, font, size and corner on the site comes from shared settings at the top of `src/styles/global.css`. Change one value there and the whole site follows.

| Setting | Controls |
| --- | --- |
| `--bg`, `--card`, `--chip` | Page background, panels and cards, tags |
| `--ink`, `--ink-2`, `--ink-3`, `--muted` | Text, from brightest to quietest |
| `--accent`, `--amber` | Cyan for links and highlights; amber for the open-to-work signal |
| `--border` | Lines and outlines |
| `--head`, `--body` | Heading and body fonts |
| `--fw-head` | Heading weight |
| `--tracking-head`, `--tracking-body`, `--tracking-caps` | Letter spacing for headings, body text and small uppercase labels |
| `--fs-2xs` to `--fs-5xl` | Fixed text sizes, smallest to largest |
| `--fs-body`, `--fs-prose`, `--fs-lead`, `--fs-section`, `--fs-title`, `--fs-hero` and others | Text sizes that scale with the screen; each is labeled with where it's used |
| `--r`, `--r-sm` | Corner rounding: containers and buttons, then small elements |

Two places can't read these settings and are set by hand: the logo (`src/components/Logo.astro`), which keeps fixed colors so it matches the favicon, and the browser bar color in `src/components/BaseHead.astro` (`theme-color`), which should match `--bg`.

