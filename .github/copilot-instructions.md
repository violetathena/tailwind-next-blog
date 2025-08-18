# Copilot Instructions for AI Agents

## Project Overview

- This is a Next.js (App Router) + Tailwind CSS markdown blogging template, using Contentlayer for content management and MDX for posts.
- The architecture is modular: `app/` for routing and pages, `components/` for UI, `data/` for site/blog/author/project data, and `layouts/` for post/page templates.
- Content is written in Markdown/MDX and processed by Contentlayer (see `contentlayer.config.ts`).
- The project is designed for easy customization and extensibility.

## Key Files & Directories

- `app/` — Next.js App Router pages and API routes. Nested folders = nested routes.
- `components/` — Reusable React components (e.g., `Card.tsx`, `Header.tsx`, `MDXComponents.tsx`).
- `data/` — Site metadata (`siteMetadata.js`), navigation (`headerNavLinks.ts`), authors, blog posts, and project data.
- `layouts/` — Blog and page layout templates (e.g., `PostLayout.tsx`, `ListLayout.tsx`).
- `contentlayer.config.ts` — Defines content sources, frontmatter fields, and MDX plugins.
- `next.config.js` — Next.js config, including Content Security Policy and image domains.
- `tailwind.config.js` (if present) and `css/tailwind.css` — Tailwind CSS config and styles.

## Developer Workflows

- **Install dependencies:** `yarn`
- **Start dev server:** `yarn dev` (runs at http://localhost:3000)
- **Build for production:** `yarn build`
- **Static export:** `EXPORT=1 UNOPTIMIZED=1 yarn build` (see README for base path/static hosting details)
- **Deploy:** Vercel (recommended), Netlify, or static hosting (see README)

## Project-Specific Patterns

- **Contentlayer:** All content (blog, authors, projects) is typed and queried via Contentlayer. Update `contentlayer.config.ts` to change schema or MDX plugins.
- **MDX Components:** Custom React components can be used in `.mdx` posts via `components/MDXComponents.tsx`.
- **Frontmatter:** Posts use Hugo-style frontmatter. See `contentlayer.config.ts` for supported fields.
- **Theming:** Light/dark mode via `ThemeSwitch.tsx` and context providers in `theme-providers.tsx`.
- **SEO:** Handled via `seo.tsx`, `sitemap.ts`, and `robots.ts` in `app/`.
- **Comments/Newsletter:** Integrations via Pliny (see README for supported providers).

## Conventions & Tips

- Use `data/` for all site content and configuration, not hardcoded in components.
- Add new authors as files in `data/authors/`.
- Add new blog posts in `data/blog/` as `.mdx` files.
- For new layouts, add to `layouts/` and reference in post frontmatter.
- Static assets (images, favicons) go in `public/static/`.
- For custom navigation, edit `data/headerNavLinks.ts`.

## References

- See `README.md` for detailed setup, deployment, and customization instructions.
- See `faq/` for advanced customization (e.g., custom MDX components, kbar search, Docker deploy).

---

_Update this file if you add new conventions, workflows, or major architectural changes._
