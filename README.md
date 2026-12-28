# pfcouto.eu.org

Personal portfolio and project journal for **Pedro Félix Couto**, built with Astro Content Collections and Markdown, deployed statically on Vercel.

## Structure

- `src/content/projects/*.md` - Markdown project case studies (rendered automatically on the home feed and `/projects/<slug>`).
- `src/data/profile.ts` - Bio, experience, education, skills, and contact links shared across the homepage and `/cv`.
- `src/components/PortfolioHome.astro` - Sidebar journal + bento home layout (`main` production layout).
- `src/pages/cv.astro` - Print-ready curriculum vitae at `/cv`.

Alternative UI prototype layouts (including the full-width Bento Canvas variant) are archived on the `prototype/layout-variants` branch.

## Adding a New Project

Drop a new `.md` file in `src/content/projects/` matching the schema in `src/content.config.ts` and place its images under `public/images/projects/<slug>/`.

## Local Development

```sh
npm install
npm run dev
```

## Build and Preview

```sh
npm run build
npm run preview
```
