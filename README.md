# Pedro Couto portfolio

An Astro portfolio for project writeups, with Markdown content for each project.

## Development

```sh
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

## Adding a project

Create a Markdown file in `src/content/projects/` with the fields defined in
`src/content.config.ts`. The collection automatically creates a project detail page and adds the
project to the home page.

## Deployment

The site is configured for `https://pfcouto.eu.org`. Connect this repository to Vercel with the
Astro framework preset and the project root as the root directory.
