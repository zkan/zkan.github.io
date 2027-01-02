import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '*.{md,mdx}',
    base: './src/content/posts',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    url: z.url().optional(),
    lang: z.enum(['th', 'en']).optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
  }),
});

const talks = defineCollection({
  loader: glob({
    pattern: '*.json',
    base: './src/content/talks',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      event: z.string(),
      url: z.url(),
      youtubeId: z.string(),
      thumbnail: image(),
      date: z.coerce.date().optional(),
      lang: z.enum(['th', 'en']).optional(),
    }),
});

export const collections = { posts, talks };
