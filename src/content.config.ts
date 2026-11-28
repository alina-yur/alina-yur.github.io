import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const talks = defineCollection({
  loader: file('src/content/talks.yaml'),
  schema: z.object({
    title: z.string(),
    event: z.string(),
    location: z.string().optional(),
    date: z.coerce.date(),
    type: z.enum(['talk', 'deep-dive', 'keynote', 'workshop', 'bof', 'livestream', 'interview', 'podcast']),
    topics: z.array(z.string()).default([]),
    url: z.string().url(),
    recording: z.boolean().default(false),
    slides: z.string().url().optional(),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const articles = defineCollection({
  loader: file('src/content/articles.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    publication: z.string(),
    date: z.coerce.date().optional(),
    topics: z.string().optional(),
    url: z.string().url(),
    tile: z.string().optional(),
    tileLabel: z.string().optional(),
    image: z.string().optional(),
    featured: z.boolean().default(false),
    lead: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const projects = defineCollection({
  loader: file('src/content/projects.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stack: z.array(z.string()),
    role: z.string(),
    repo: z.string().url(),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    image: z.string().optional(),
    imageFit: z.enum(['contain', 'cover']).default('cover'),
    topics: z.array(z.string()).default([]),
    year: z.number().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const community = defineCollection({
  loader: file('src/content/community.yaml'),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    description: z.string(),
    url: z.string().url().optional(),
    order: z.number().default(99),
  }),
});

const gallery = defineCollection({
  loader: file('src/content/gallery.yaml'),
  schema: z.object({
    file: z.string(),
    alt: z.string(),
    row: z.union([z.literal(1), z.literal(2)]),
    order: z.number().default(99),
    focus: z.string().optional(),
  }),
});

export const collections = { talks, articles, projects, community, gallery };
