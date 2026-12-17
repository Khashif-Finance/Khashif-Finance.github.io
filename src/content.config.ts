import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    year: z.string(),
    status: z.string(),
    coauthors: z.string().optional(),
    sample: z.string(),
    framework: z.string().optional(),
    methods: z.array(z.string()),
    topics: z.array(z.string()).default([]),
    doi: z.string().optional(),
    ssrnUrl: z.string().url().optional(),
    pdfUrl: z.string().optional(),
    codeUrl: z.string().optional(),
    thesisNote: z.string().optional(),
    abstract: z.string(),
    bibtex: z.string(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    readingTime: z.string().optional(),
    crossPostUrl: z.string().url().optional(),
    crossPostVenue: z.string().optional(),
    coverImage: z.string().optional(),
    coverCaption: z.string().optional(),
    coverWidth: z.number().int().optional(),
    coverHeight: z.number().int().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { research, writing };
