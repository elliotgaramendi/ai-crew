# AI Crew — Intelligent Systems Lab

Premium website for **AI Crew**, an AI engineering lab building intelligent systems, agent workflows, data platforms, and production-grade AI experiences.

![AI Crew preview](./public/ai-crew-preview.png)

## Links

- Repository: [github.com/elliotgaramendi/ai-crew](https://github.com/elliotgaramendi/ai-crew)
- Demo: [elliotgaramendi.github.io/elliotgaramendi-cv](https://ai-crew-unmsm.vercel.app/)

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

## Despliegue en VPS con Docker Compose

Valida localmente el lint, los tipos, las pruebas unitarias y el build de producción:

```bash
pnpm install --frozen-lockfile
pnpm validate
```

Construye e inicia el contenedor:

```bash
docker compose build
docker compose up -d
```

La aplicación queda disponible únicamente en `127.0.0.1:3001`; no se publica directamente a Internet. La arquitectura de producción es:

```text
Internet → Nginx en el host → 127.0.0.1:3001 → Docker → Next.js:3000
```

Consulta el estado y los logs:

```bash
docker compose ps
docker compose logs --tail=100 ai-crew
```

Detén la aplicación:

```bash
docker compose down
```

## Author

Made with love by [Elliot Garamendi](https://github.com/elliotgaramendi).
