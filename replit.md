# Workspace

## Overview

PNW Pathways — non-profit web platform connecting underrepresented Pacific Northwest students to scholarships, internships, mentorship, jobs, and campus tours. Single-page editorial site with a working newsletter signup backed by Postgres.

Artifacts:
- `pnw-pathways` (react-vite, mounted at `/`) — landing page
- `api-server` (Express, mounted at `/api`) — newsletter subscribe + stats endpoints

Dynamic features:
- Newsletter signup persists to `newsletter_subscribers` table
- Live subscriber count surfaced via `/api/newsletter/stats`

Content model:
- Scholarships, Internships, and Jobs are all organized by **career-field categories** with a shared shape: `slug`, `name`, `short`, `blurb`, lucide `icon`, and an array of items. Source-of-truth data files live at `artifacts/pnw-pathways/src/data/{scholarships,internships,jobs}.ts` with `getCategoryBySlug` / `getInternshipCategoryBySlug` / `getJobCategoryBySlug` helpers.
- Home page renders **category overview cards** for each section that link to dedicated category detail pages: `/scholarships/:slug`, `/internships/:slug`, `/jobs/:slug` (registered in `App.tsx`). Each detail page shares the same template (forest header, item grid, "other fields" grid, footer).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
