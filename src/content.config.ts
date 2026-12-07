import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const PLATFORMS = ['Home Server', 'iPhone', 'Mac', 'Apple TV'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    platforms: z.array(z.enum(PLATFORMS)).min(1),
    // Lab-speak status shown on the card.
    status: z.enum(['In service', 'In trials', 'On the bench', 'Archived']).default('In service'),
    // App icon shown on the project card: a square image path, or the back and
    // front layers of a layered tvOS icon (stacked in CSS).
    icon: z
      .union([z.string(), z.object({ back: z.string(), front: z.string() })])
      .optional(),
    // Lower numbers sort first within the projects list.
    order: z.number().default(100),
  }),
});

export const collections = { projects };
