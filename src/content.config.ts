import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      cover: image(),
      coverAlt: z.string().min(1),
      published: z.boolean().default(true),
      order: z.number().int().default(999),
      date: z.coerce.date().optional(),
      technologies: z.array(z.string()).default([]),
      role: z.string().optional(),
      demo: z.string().url().optional(),
      github: z.string().url().optional(),
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string().min(1),
          })
        )
        .default([]),
      objective: z.string().optional(),
      process: z.string().optional(),
      result: z.string().optional(),
    }),
});

export const collections = { projects };
