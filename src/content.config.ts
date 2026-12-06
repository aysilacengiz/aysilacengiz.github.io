import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const reference = z.object({
  key: z.string(),
  authors: z.string(),
  title: z.string(),
  venue: z.string().optional(),
  year: z.number(),
  url: z.string().url().optional(),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    status: z.enum(['Draft', 'Working Note', 'Progress Update', 'Published']),
    topics: z.array(z.string()).default([]),
    abstract: z.string(),
    references: z.array(reference).default([]),
    hidden: z.boolean().default(false),
  }),
});

export const collections = { notes };
