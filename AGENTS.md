<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project quick-start

- Stack: Next.js **16.4.6**, React **19**, TypeScript, App Router (`app/`), Tailwind CSS **4.3.3**.
- Install: `npm install`
- Dev server: `npm run dev` → http://localhost:3000
- Build: `npm run build`
- Production start: `npm start`
- Type check: `npx tsc --noEmit` (no script in `package.json`)
- Lint: `npm run lint` (runs `eslint` directly)

## Toolchain gotchas

- **Tailwind v4 is CSS-first.** All theme config lives in `app/globals.css` (`@import "tailwindcss"` + `@theme inline`). There is **no `tailwind.config.*`**. The CSS pipeline is wired in `next.config.ts` via `@tailwindcss/turbopack`.
- **ESLint uses the flat config format.** Config is in `eslint.config.mjs` (`eslint-config-next/core-web-vitals` + `typescript`). The `lint` script is literally `eslint`, not `next lint`.
- **Path alias:** `@/*` resolves to the repo root (`./*`) per `tsconfig.json`.
- **Keep `next.config.ts` quirks intact:** `cacheComponents`, `partialPrefetching`, and `experimental.agentFeedback` are enabled. Don't strip them unless you intend to change behavior.
- **`next-env.d.ts` is generated and `.gitignore`d.** Don't edit it manually.

## Development conventions

- **App Router with client boundaries.** Any file that uses React hooks, browser APIs (`localStorage`, event handlers, `useRouter`), or Axios requests must be marked `'use client'`. Keep server components for pure rendering when possible.
- **TypeScript strict.** The repo runs `strict: true`. Avoid `any`; prefer explicit types in `types/` and named interfaces. Run `npx tsc --noEmit` before considering a change done.
- **JWT auth is client-side only.** The access token is stored in `localStorage` under the key `token`. `lib/api.ts` attaches `Authorization: Bearer <token>` automatically on every request. Never read `localStorage` in a server component or during SSR.
- **Single source of truth for API paths.** Backend routes and environment assumptions live in `lib/config.ts`. If the backend contract changes (paths, field names, ports), update only that file before touching components.
- **Thin pages, fat components/hooks.** `app/**/page.tsx` files should compose components. Forms, tables, guards, and data fetching live in `components/` or `contexts/`.
- **Verify before finishing.** After changes, run `npm run lint` and `npx tsc --noEmit`.
