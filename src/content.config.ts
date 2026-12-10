import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TYPE_KEYS, CANON, RELATION_KINDS } from './lib/types.mjs';

const articles = defineCollection({
  // Id = file name, so /wiki/<file-name>/ stays stable if a file changes folder.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    type: z.enum(TYPE_KEYS as [string, ...string[]]),
    canon: z.enum(CANON as [string, ...string[]]).default('Draft'),
    summary: z.string().default(''),
    aliases: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    fields: z.record(z.string(), z.union([z.string(), z.number()])).default({}),
    related: z.array(z.string()).default([]),
    image: z.string().optional(),
    visibility: z.enum(['team', 'public', 'draft']).default('team'),
    source: z.string().optional(),
    source_url: z.string().url().optional(),
    featured: z.boolean().default(false),
    // Typed links that power the relationship web and trees.
    relations: z.array(z.object({
      to: z.string(),
      kind: z.enum(RELATION_KINDS as [string, ...string[]]),
      note: z.string().optional(),
    })).default([]),
    // Timeline placement for events: order sorts, when is the label shown.
    timeline: z.object({ order: z.number(), when: z.string().default('') }).optional(),
    // Pin on a map: map id from src/lib/maps.mjs, x and y in percent of the image.
    map: z.object({ id: z.string().default('region'), x: z.number(), y: z.number(), side: z.enum(['right', 'left', 'top', 'bottom']).default('right') }).optional(),
  }),
});

export const collections = { articles };
