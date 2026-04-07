# AGENTS.md

This file provides guidance for AI coding agents working on this Next.js 16 project.

See [CLAUDE.md](./CLAUDE.md) for Claude-specific instructions.

## Project Overview

**SubRip** — YouTube Subtitle Downloader built with Next.js 16.2.2.

## Tech Stack

- **Next.js 16.2.2** (App Router, Turbopack default)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS v4** (CSS-first config via `@theme` in `globals.css`)
- **Node.js ≥ 20.9**

## Key Conventions

### Next.js 16 specifics
- Turbopack is the default bundler — `next dev` uses it automatically. Use `next dev --webpack` only if needed.
- `viewport` metadata must be exported separately from `metadata` (use `Viewport` type from `next/server`).
- Use `connection()` from `next/server` in Route Handlers that opt into dynamic rendering.
- Async request APIs (`cookies()`, `headers()`, `params`, `searchParams`) are now stable — always `await` them in Server Components and Route Handlers.
- No `runtime = "nodejs"` export needed in Route Handlers — Node.js is the default.

### Tailwind CSS v4
- No `tailwind.config.ts` — configuration lives in `app/globals.css` via the `@theme {}` block.
- Import with `@import "tailwindcss"` (not `@tailwind base/components/utilities`).
- PostCSS plugin is `@tailwindcss/postcss` (not `tailwindcss`).

### File structure
```
app/
  api/subtitles/route.ts   # Dynamic route handler
  globals.css              # Tailwind v4 config + global styles
  layout.tsx               # Root layout with metadata + viewport
  page.tsx                 # Client component UI
lib/
  subtitles.ts             # Pure format-conversion utilities (no Next.js deps)
```

### Patterns to follow
- Keep all business logic in `lib/` — keep `app/` files thin.
- `page.tsx` is a Client Component (`"use client"`) — heavy interactivity lives here.
- Error handling: always return `NextResponse.json({ error: string }, { status: N })` from route handlers.

## Commands

```bash
npm run dev       # Start dev server (Turbopack)
npm run build     # Production build
npm run lint      # ESLint
npm run lint:fix  # ESLint with auto-fix
```
