# SubRip — YouTube Subtitle Downloader

A sleek Next.js 16 app to download subtitles from any YouTube video in multiple formats.

## Features

- **Multi-format export**: SRT, VTT, TXT, JSON, XML
- **All languages**: Manual and auto-generated captions
- **Instant preview**: See subtitle cues in real time before downloading
- **Copy to clipboard**: One-click copy of the full output
- **No auth required**: Works without a YouTube API key

## Tech Stack

- **Next.js 16.2.2** (App Router, Turbopack default bundler)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS v4** (CSS-first config)
- **Node.js ≥ 20.9**

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server (Turbopack by default in Next.js 16)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Next.js 16 Highlights Used

| Feature | Detail |
|---|---|
| Turbopack default | `next dev` uses Turbopack automatically — no flag needed |
| `connection()` API | Route handlers use `connection()` to opt into dynamic rendering |
| Separate `viewport` export | `Viewport` type exported separately from `Metadata` |
| Tailwind CSS v4 | CSS-first config via `@theme {}` in `globals.css` — no `tailwind.config.ts` |
| `AGENTS.md` / `CLAUDE.md` | AI agent guidance files included by default |

## How It Works

1. User pastes a YouTube URL into the search bar
2. The frontend extracts the video ID and calls `/api/subtitles?videoId=...`
3. The Route Handler calls `connection()` then fetches the YouTube watch page, extracting `ytInitialPlayerResponse`
4. Caption track URLs are fetched and parsed from YouTube's XML transcript format
5. The client converts the parsed cues to the selected format (SRT/VTT/TXT/JSON/XML)
6. The user can copy or download the result

## Project Structure

```
app/
  api/
    subtitles/
      route.ts        # Dynamic Route Handler (connection() + fetch)
  globals.css         # Tailwind v4 CSS-first config + global styles
  layout.tsx          # Root layout — metadata + viewport (separate exports)
  page.tsx            # Main UI (Client Component)
lib/
  subtitles.ts        # Pure format-conversion utilities
AGENTS.md             # AI agent project guidance
CLAUDE.md             # Claude-specific guidance
```

## Supported URL Formats

- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`
- Bare video ID: `dQw4w9WgXcQ`
