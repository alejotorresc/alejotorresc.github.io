import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/case-studies' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    client: z.string().optional(),
    year: z.number().int().optional(),
    disciplines: z.array(z.string()).default([]),
    role: z.string().optional(),
    cover: z.object({ src: image(), alt: z.string().min(1) }).optional(),
    order: z.number().int().default(0),
    draft: z.boolean().default(true),
  }),
});

export const collections = { caseStudies };
