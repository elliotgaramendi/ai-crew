# AI Crew

Premium web experience for AI Crew, an AI Engineering Lab.

## Getting Started

Install dependencies and run the development server with pnpm:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm validate
pnpm start
```

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Compiler

## Architecture Direction

The site is data-driven from `data/ai-crew.content.json`, validated and normalized through `lib/content`, and exposed through `/api/content` for future integrations. Server Components read content directly through `getContent()` to avoid self-fetching.

## Deploy on Vercel

This project includes `vercel.json` with pnpm install and build commands.

```bash
pnpm validate
```

Then import the repository in Vercel. Vercel will run:

```bash
pnpm install --frozen-lockfile
pnpm build
```

## Docker / VPS

The Next.js config uses `output: "standalone"` so the app can run in a small production container.

```bash
docker build -t ai-crew .
docker run --rm -p 3000:3000 ai-crew
```
