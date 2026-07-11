# Architecture

This project uses a practical clean architecture for a single Next.js App Router site. Keep the boundaries simple and explicit.

## Layers

- `app/`: route entrypoints, route handlers, metadata, and server-first composition.
- `components/ui/`: shadcn/ui source components only. Do not add product logic here.
- `components/app/`: app-level primitives built on top of shadcn, such as `AppSection`, `AppSectionHeader`, and `AppCard`.
- `components/shell/`: global page chrome such as navbar and footer.
- `components/sections/`: top-level page sections. Section-specific cards, diagrams, and client components live inside their section folder.
- `components/features/`: interactive product features with their own state, hooks, and UI composition.
- `components/providers/`: global client infrastructure providers.
- `config/`: stable site configuration and navigation.
- `data/`: local editable content.
- `lib/content/`: content schemas, normalization, and server-side content access.
- `types/`: shared public types that do not belong to a smaller module.

## Data Flow

Future content should flow in one direction:

`data/ai-crew.content.json` -> `lib/content/schema.ts` -> `lib/content/normalize.ts` -> `lib/content/get-content.ts` -> `app/page.tsx` -> visual components by props.

The `/app/api/content/route.ts` route will be an HTTP adapter over the same normalized content, not a second source of truth.

## Rules

- Components receive props and do not import JSON, Zod, or filesystem APIs.
- `app/page.tsx` may import server-side content access when the content layer exists.
- Keep shadcn components owned source in `components/ui`.
- Keep reusable product primitives in `components/app`; do not create global `cards/` or `visuals/` dumping grounds.
- Keep feature behavior out of `components/shell`; shell is global app chrome only.
- Keep section-specific visualizations colocated with their section.
- Keep app-wide providers in `components/providers/`, not in visual layout folders.
- Keep `lib/utils.ts` as the canonical utility module for shadcn's `cn()`.
- Do not add a `src` directory.
- Do not add generic `domain/`, `application/`, or `infrastructure/` folders unless the app grows beyond this site.
