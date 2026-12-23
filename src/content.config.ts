import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TYPE_KEYS, CANON, RELATION_KINDS, GALLERY_KINDS, GALLERY_STATUS, REVIEW } from './lib/types.mjs';

// The /admin editor can write "" or null for fields left empty; treat those as not set.
const blank = <T extends z.ZodTypeAny>(t: T) => z.preprocess((v) => (v === '' || v === null ? undefined : v instanceof Date ? v.toISOString().slice(0, 10) : v), t);

const pinSchema = z.object({ id: z.string().default('region'), x: z.number(), y: z.number(), side: blank(z.enum(['right', 'left', 'top', 'bottom']).default('right')), label: blank(z.string().optional()), from: blank(z.number().optional()), to: blank(z.number().optional()) });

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
    canon: blank(z.enum(CANON as [string, ...string[]]).default('Draft')),
    summary: blank(z.string().default('')),
    aliases: blank(z.array(z.string()).default([])),
    tags: blank(z.array(z.string()).default([])),
    fields: z.preprocess((v) => (v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => x !== null && x !== undefined).map(([k, x]) => [k, x instanceof Date ? x.toISOString().slice(0, 10) : typeof x === 'boolean' ? String(x) : x])) : v ?? undefined),
      z.record(z.string(), z.union([z.string(), z.number()])).default({})),
    related: blank(z.array(z.string()).default([])),
    image: blank(z.string().optional()),
    visibility: blank(z.enum(['team', 'public', 'draft']).default('team')),
    source: blank(z.string().optional()),
    source_url: blank(z.string().url().optional()),
    featured: blank(z.boolean().default(false)),
    // Typed links that power the relationship web and trees.
    relations: blank(z.array(z.object({
      to: z.string(),
      kind: z.enum(RELATION_KINDS as [string, ...string[]]),
      note: blank(z.string().optional()),
    })).default([])),
    // Timeline placement for events: order sorts, when is the label shown.
    timeline: blank(z.object({ order: z.number(), when: z.string().default('') }).optional()),
    // Pins on maps: a list of {id, x, y, side, label}; id from src/lib/maps.mjs, x and y in percent of the image.
    // A single object is accepted too. label overrides the pin text (e.g. a faction pinned at its checkpoint).
    map: blank(z.union([pinSchema, z.array(pinSchema)]).optional()).transform((v) => (v == null ? [] : Array.isArray(v) ? v : [v])),
    // Reference pictures. src is a path under public/, e.g. /images/pacific-crown/primary-logo.jpg.
    gallery: blank(z.array(z.object({
      src: z.string(),
      caption: blank(z.string().default('')),
      kind: blank(z.enum(GALLERY_KINDS as [string, ...string[]]).default('concept')),
      status: blank(z.enum(GALLERY_STATUS as [string, ...string[]]).default('Working')),
      date: blank(z.string().optional()),
      source: blank(z.string().optional()),
      source_url: blank(z.string().optional()),
    })).default([])),
    // Calendar days: date is YYYY-MM-DD, or MM-DD with yearly: true for holidays.
    calendar: blank(z.array(z.object({ date: z.string(), label: blank(z.string().optional()), yearly: blank(z.boolean().default(false)) })).default([])),
    // Dictionary entries, for Language & Names articles.
    words: blank(z.array(z.object({ word: z.string(), meaning: z.string(), root: blank(z.string().optional()), notes: blank(z.string().optional()), canon: blank(z.enum(CANON as [string, ...string[]]).default('Draft')) })).default([])),
    // Dated decisions about this article's subject. They also show on /decisions/, newest first.
    // by defaults to Jordan. quote is his own words where we have them. superseded marks one a later call replaced.
    decisions: blank(z.array(z.object({
      date: blank(z.string()),
      text: z.string(),
      by: blank(z.string().default('Jordan')),
      quote: blank(z.string().optional()),
      source: blank(z.string().optional()),
      superseded: blank(z.boolean().default(false)),
    })).default([])),
    // Script review, for scenes. Set from the scene's /dialogue/ page by the person who read it. No review means Draft.
    // hash is the script as it was when they passed it, so later changes show as "changed since review".
    review: blank(z.object({
      state: blank(z.enum(REVIEW as [string, ...string[]]).default('Draft')),
      by: blank(z.string().optional()),
      on: blank(z.string().optional()),
      hash: blank(z.string().optional()),
    }).optional()),
    // Voice IDs, for scenes: this scene's code and the highest number given to each speaker. Written by
    // src/lib/voice-ids.mjs on every save; don't edit by hand, or a cut line's ID could be handed out again.
    voice: blank(z.object({ code: z.string(), used: z.record(z.string(), z.number()).default({}) }).optional()),
    // Where this lives in Unreal: level, asset folders or paths, actor labels (wildcards ok), a location in cm.
    unreal: blank(z.object({
      level: blank(z.string().optional()),
      assets: blank(z.array(z.string()).default([])),
      actors: blank(z.array(z.string()).default([])),
      location: blank(z.object({ x: z.number(), y: z.number(), z: z.number().default(0) }).optional()),
      notes: blank(z.string().optional()),
    }).optional()),
  }),
});

export const collections = { articles };
