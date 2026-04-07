# CLAUDE.md

This file provides Claude-specific guidance. See [AGENTS.md](./AGENTS.md) for general project instructions.

## Claude-specific notes

- Always read `AGENTS.md` first for project conventions.
- When modifying the API route, remember `connection()` must be awaited before reading `searchParams`.
- Tailwind v4 — do NOT create or edit `tailwind.config.ts`; all config is in `app/globals.css`.
- Do NOT add `runtime = "nodejs"` to route handlers — it is the default in Next.js 16.
- The `viewport` export in `layout.tsx` must stay separate from `metadata`.
