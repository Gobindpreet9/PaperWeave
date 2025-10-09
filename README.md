# PodPoiesis

Modern Next.js application for generating cinematic audio from uploaded documents or URLs. The web app lives in the `web/` directory and ships with in-memory services for rapid prototyping.

## Project Layout

- `web/` – Next.js 15 app (App Router) with UI, API routes, and Vitest tests
- `web/src/app/api/audio/` – Provider-agnostic audio generation endpoint backed by Dia and ElevenLabs adapters
- `web/src/app/api/uploads/` – Upload ingestion endpoint with an in-memory store
- `web/src/components/` – Reusable UI components built with shadcn/ui and Tailwind v4 primitives
- `web/src/server/audio/` – Audio service dispatcher, providers, stores, and tests
- `web/src/server/uploads/` – Temporary upload store used by `/api/uploads`
- `web/docs/` – Product docs (`PRD.md`, `plan.md`, `progress-summary.md`)

## Getting Started

```bash
cd web
npm install
npm run dev
```

The dev server launches with Turbopack. Navigate to `http://localhost:3000` for the UI.

## Key Flows

- **Upload documents**: Visit `/upload`, drag in `.txt` (and other plain-text) files, or submit URLs. Parsed text and metadata are saved via `/api/uploads`.
- **Generate audio**: Go to `/generate`, select an uploaded source, choose format and voice, then request audio. `/api/audio` orchestrates Dia/ElevenLabs calls and stores results in memory.

## Configuration

| Variable | Description | Default |
| --- | --- | --- |
| `ELEVENLABS_API_KEY` | Optional API key for premium provider | Reads from environment when set |
| `DIA_API_KEY` | Dia provider token (if using hosted service) | Reads from environment when set |

Set environment variables in `.env.local` inside `web/` before running `npm run dev` if you plan to hit live providers.

## Testing

```bash
cd web
npm run test
```

Vitest covers the audio dispatcher and provider integrations with mocked fetch calls.

## Current Status

- UI and API wiring for upload → generate flow are **complete** using in-memory stores.
- Plain-text uploads are parsed immediately; binary formats (PDF, DOCX, EPUB) are marked `processing` until parsers land.
- Audio generation succeeds when provider quotas/keys are available; quota errors surface in the UI and logs.

## Roadmap Highlights

- Persist uploads and audio records in a real database + object storage.
- Add parsers for PDF, DOCX, EPUB to populate `content`, `wordCount`, and `estimatedDuration`.
- Wire the Library dashboard to live data and integrate credit accounting.
- Introduce background jobs/queues for long audio synthesis tasks.

## Notes

- In-memory stores reset when the dev server restarts—suitable for prototyping only.
- Keep the Next.js app inside `web/` to maintain separation if backend services are added later.
