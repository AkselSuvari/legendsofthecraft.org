import { defineCollection, z } from 'astro:content';

export const episodes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    audioUrl: z.string().url(),
    duration: z.string().optional(),
    thumbnail: z.string().optional(),
  }),
});
