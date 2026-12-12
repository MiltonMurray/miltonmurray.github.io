import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Pages CMS stores a picked entry as its file path (src/content/blog/my-post.md).
// Astro identifies entries by id (my-post), so normalize before the reference check.
const ref = (collection: 'blog' | 'work') =>
  z.preprocess(
    (v) => (typeof v === 'string' ? v.replace(/^.*\//, '').replace(/\.mdx?$/, '') : v),
    reference(collection),
  );

// How an idea developed: links live on the NEWER entry ("builds on"), so older
// entries are never edited. "Followed by" is derived at build time (src/lib.ts).
const lineage = {
  series: z.string().optional(),
  buildsOnPosts: z.array(ref('blog')).default([]),
  buildsOnWork: z.array(ref('work')).default([]),
};

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    type: z.enum(['note', 'article', 'experiment']).default('article'),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tag: z.string(),
    aiUse: z.string().default(''),
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    ...lineage,
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    domain: z.string(),
    year: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    timeline: z.string(),
    aiAssisted: z.boolean().default(true),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    ai: z
      .object({ summary: z.string().default(''), delegated: z.string().default(''), reviewed: z.string().default(''), proof: z.string().default('') })
      .optional(),
    diagram: z.string().optional(),
    diagramCaption: z.string().optional(),
    order: z.number().default(100),
    ...lineage,
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, work };
