# Publishing guide

How to publish on the site and connect ideas over time. Everything here can be done in Pages CMS; the field names in parentheses are the frontmatter keys if you edit files directly.

## Blog post types

Pick a **Type** (`type`) for every post. It shows as a small label on the post and in the blog list, and drives the filters at `/blog/notes/`, `/blog/articles/` and `/blog/experiments/`.

| Type | Use it for | Example |
| --- | --- | --- |
| **Note** (`note`) | An original observation, question or hypothesis. No conclusion required. | "What Teamfight Tactics Can Teach Us About Agentic Engineering" |
| **Article** (`article`) | Developed knowledge and reasoning, often expanding an earlier note. | "What I check before trusting AI-generated SQL" |
| **Experiment** (`experiment`) | A hypothesis put to the test: method, observations, findings, limits. A failed experiment is still worth publishing. | "Can an agent write idempotent consumers unaided?" |

Case studies, projects and products stay in **Work**. If you leave Type empty, a post counts as an Article.

How these map to what a reader should trust:

- **Notes** are observations and hypotheses.
- **Articles** are established technical knowledge.
- **Experiments** are experimental findings.
- **Case studies** are verified engineering outcomes.

## Connecting ideas

**Start with a note.** Notes are seeds: articles, experiments and case studies grow from them. It's encouraged, not required. Work that never started as a note can still be published.

Connections are always added to the **newer** entry, never the older one. That keeps older posts exactly as published, with their original dates, even when your thinking changes.

- **Builds on (posts)** (`buildsOnPosts`): earlier posts this one develops.
- **Builds on (work)** (`buildsOnWork`): earlier case studies or projects this one develops.

The older entry shows the link back automatically. You never edit it. At the end of each page, **How this idea developed** shows:

- **Started as:** the seed notes at the root of the chain, even several steps back.
- **Builds on:** the direct links you picked.
- **What grew from this** (on notes): everything that came from the note, however many steps away.
- **Followed by** (on everything else): the next step.

A typical path, all optional and in any order:

```text
Note  →  Article  →  Experiment  →  Case study  →  Product
```

- One note can lead to several articles.
- Several notes can feed one experiment.
- An article can stand alone, with no connections.

### Example

1. Publish a note: `what-teamfight-tactics-can-teach-us-about-agentic-engineering`.
2. Months later, publish an article. Under **Builds on (posts)**, pick that note.
3. Later, publish a case study. Under **Builds on (posts)**, pick the article.

Result: the case study shows it **started as** the note, and the note lists both the article and the case study under **What grew from this**.

In a file, the same thing looks like:

```yaml
type: article
buildsOnPosts: ["what-teamfight-tactics-can-teach-us-about-agentic-engineering"]
```

## Series

Give entries the same **Series** name (`series`), for example `Agentic Engineering Perspectives`. Each one then lists the rest of the series in date order. The list appears once a series has at least two published entries.

## Safety checks

The build fails, and nothing deploys, if:

- an entry builds on something that doesn't exist (a typo or a deleted post), or
- a **published** entry builds on a **draft**. Publish the earlier one first, or remove the link.

A post's file name can't be `notes`, `articles` or `experiments`, because those are the filter pages.

## Drafts

Turn on **Draft** (`draft: true`) to keep anything off the site. Drafts never appear in lists, RSS, the sitemap or anyone's "Followed by" links.

## AI use

**AI used for** (`aiUse`) is optional on every type. When filled in, the post ends with "Written by me. AI used for …".
