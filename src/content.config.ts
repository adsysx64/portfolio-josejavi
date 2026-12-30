import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('José Javier García Márquez'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const proyectos = defineCollection({
  loader: glob({ base: './src/content/proyectos', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    area: z.string(),
    status: z.enum(['Planificado', 'En desarrollo', 'Completado']),
    tags: z.array(z.string()).default([]),
    repo: z.url().optional(),
    demo: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, proyectos };
