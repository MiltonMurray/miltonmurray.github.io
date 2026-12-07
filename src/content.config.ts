import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tag: z.string(),
    aiUse: z.string().default(''),
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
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
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, work };
