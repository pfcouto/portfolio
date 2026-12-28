import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		slug: z.string(),
		tagline: z.string(),
		summary: z.string(),
		url: z.string().url(),
		urlLabel: z.string(),
		status: z.string(),
		year: z.string(),
		role: z.string(),
		category: z.string(),
		featured: z.boolean().default(false),
		order: z.number().default(1),
		stack: z.array(z.string()),
		tags: z.array(z.string()),
		coverLight: z.string(),
		coverDark: z.string(),
		coverAlt: z.string(),
		secondaryLight: z.string().optional(),
		secondaryDark: z.string().optional(),
		secondaryAlt: z.string().optional(),
		gallery: z
			.array(
				z.object({
					light: z.string(),
					dark: z.string(),
					alt: z.string(),
					caption: z.string(),
					aspect: z.enum(['wide', 'portrait', 'square']).default('wide'),
				}),
			)
			.default([]),
		highlights: z.array(z.string()).default([]),
	}),
});

export const collections = { projects };
