import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		category: z.string(),
		order: z.number(),
		url: z.string().url(),
		cover: z.string().url(),
		coverAlt: z.string(),
		visualStyle: z.enum(['screenshot', 'icon'])
	})
});

export const collections = { projects };
