# AGENTS.md

## Cursor Cloud specific instructions

### Overview

This is a **Remotion** project — a React-based framework for creating videos programmatically. The single product is the Remotion video composition, developed and previewed via **Remotion Studio**.

### Key commands

All standard commands are in `package.json`:

| Task | Command |
|------|---------|
| Dev server (Studio) | `npm run dev` |
| Lint (ESLint + tsc) | `npm run lint` |
| Bundle | `npm run build` |
| Render video | `npx remotion render MyComp out/video.mp4` |

### Non-obvious notes

- **Remotion Studio** runs on port `3000` by default. Pass `--port <N>` after `--` to override: `npm run dev -- --port 4000`.
- First render downloads Chrome Headless Shell (~87 MB). Subsequent renders use the cached binary (stored under `node_modules/.cache`).
- `build/` and `out/` directories are generated artifacts and should not be committed.
- The project uses `tailwindcss` v4 with `@remotion/tailwind-v4` integration.
