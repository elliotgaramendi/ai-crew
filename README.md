# AI Crew — Intelligent Systems Lab

Premium website for **AI Crew**, an AI engineering lab building intelligent systems, agent workflows, data platforms, and production-grade AI experiences.

![AI Crew preview](./public/ai-crew-preview.png)

## Links

- Repository: [github.com/elliotgaramendi/ai-crew](https://github.com/elliotgaramendi/ai-crew)
- CV: [elliotgaramendi.github.io/elliotgaramendi-cv](https://elliotgaramendi.github.io/elliotgaramendi-cv/)

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm test:unit
pnpm test:e2e
pnpm build
pnpm validate
```

## Testing

- `pnpm test:unit` runs fast unit and component tests with Vitest.
- `pnpm test:e2e` runs browser tests with Playwright.
- `pnpm validate` runs lint, typecheck, unit/component tests, and production build.

## Main Stack

- Next.js 16
- React 19
- Three.js
- shadcn/ui

## Deploy

Ready for Vercel:

```bash
pnpm validate
```

Future-ready for VPS/Docker:

```bash
docker build -t ai-crew .
docker run --rm -p 3000:3000 ai-crew
```

## Author

Made with love by [Elliot Garamendi](https://github.com/elliotgaramendi).
