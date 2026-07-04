# AI Crew

Premium web experience for IAgent Crew, an AI Engineering Lab.

## Getting Started

Install dependencies and run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

```bash
pnpm lint
pnpm build
pnpm start
```

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Compiler

## Architecture Direction

The site will be data-driven from `data/ai-crew.content.json`, validated and normalized through `lib/content`, and exposed through an internal API route for future integrations.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
