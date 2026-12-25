import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
});

const collection = (folder: string) =>
  defineCollection({ loader: glob({ base: `./src/content/${folder}`, pattern: '**/*.{md,mdx}' }), schema });

export const collections = {
  posts: collection('posts'),
  // Filler to see the design. Never in production; delete it once there are real posts.
  examples: collection('examples'),
};
