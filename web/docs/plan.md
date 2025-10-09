# PodPoiesis Technical Plan

## Objectives

- Translate PRD goals into an actionable technical roadmap for an MVP built with Next.js and shadcn/ui.
- Surface research spikes (e.g., ElevenLabs API, hosting) needed before implementation.
- Identify architectural choices, dependencies, and sequencing that enable iterative delivery.

## Document Structure Update (October 2025)

- **Consolidated Docs:** `plan.md` now absorbs the previous `ui-roadmap.md` and `style-guide.md` content so that delivery sequencing and design standards live in one reference.
- **Remaining References:** `progress-summary.md` captures week-to-week execution; `PRD.md` remains authoritative for product scope.
- **Cleanup Suggestion:** With this consolidation, only three docs contain canonical content. The thin stubs left in `ui-roadmap.md` and `style-guide.md` can be deleted once downstream links are updated.

## Architecture Overview

- **Frontend:** Next.js (App Router) with TypeScript, React Server Components where helpful, shadcn/ui for primitives, Tailwind CSS for layout.
- **API Layer:** Next.js Route Handlers / Server Actions for authenticated requests, edge functions only where low latency is critical (e.g., webhook processing).
- **Background Processing:** Queue-based workers (e.g., Vercel Queues, Cloudflare Queues, or a managed alternative) for long-running audio generation and chapter processing; MVP can start with simple on-demand jobs plus polling.
- **Persistence:** Hosted Postgres (Supabase / Neon) for relational data (users, documents, audio metadata, playlists); object storage (Supabase Storage / AWS S3) for uploaded documents and generated audio.
- **Auth:** NextAuth.js (Auth.js) with passwordless email + OAuth providers (Google) for streamlined onboarding.
- **Payments (if in-scope for MVP):** Stripe Billing for subscriptions, usage metering for credits.
- **Integrations:** ElevenLabs API for voice synthesis; RSS feed generation delivered via static XML hosted alongside app.

## Core Technologies & Tools

- **Next.js 14+** for hybrid SSR/ISR, server actions, and API routes.
- **TypeScript** across frontend/backend for type safety.
- **shadcn/ui** components (plan to register: `button`, `input`, `textarea`, `dialog`, `form`, `tabs`, `accordion`, `table`, `card`, `dropdown-menu`, `sheet`, `progress`, `alert`, `badge`, `toast`); confirm additions via shadcn registry tool before scaffold.
- **Tailwind CSS** with shadcn preset; include design tokens for brand voice (dark/light themes).
- **Prisma ORM** for Postgres access and schema migrations.
- **Upload handling:** `next/image` for previews; `uploadthing` or `next-s3-upload` for document uploads if storage requires signed URLs.
- **State/Data fetching:** React Query (TanStack) or Next.js fetch cache; prefer server actions for mutate flows.
- **Testing:** Vitest/jest for units, Playwright or Cypress for E2E, Storybook (optional) for component review.
- **Observability:** Vercel Analytics, PostHog (optional) for product metrics aligned with PRD success metrics.

## Feature Breakdown & Tasks

### 1. Content Ingestion

- **UI:** Upload modal/page with drag-and-drop; URL ingestion form using shadcn `form`, `input`, `button`.
- **File Handling:** Implement document parsing pipeline (PDF, EPUB, DOCX, TXT) using server-side libraries (e.g., `pdf-parse`, `epub2`, `docx`).
- **Article Extraction:** Integrate readability parser (e.g., Mozilla Readability) for URL content.
- **Storage:** Persist raw text + metadata to Postgres; store original file in object storage.
- **Validation:** File size/type limits; progress indicator using shadcn `progress`.
- **Research:** Evaluate serverless limits for file parsing vs. need for dedicated worker.

### 2. Audio Generation & Customization

- **Audio Request UI:** Wizard flow (format selection, voice choice, persona prompt) built with shadcn `tabs`, `radio-group`, `textarea`.
- **Voice Library:** Fetch available voices from ElevenLabs; cache in Postgres.
- **Generation Pipeline:**
  - **Research:** ElevenLabs API capabilities (multi-speaker, SSML, persona prompts), pricing, rate limits.
  - **Implementation:** Queue job to request audio, poll job status, store resulting audio in object storage.
- **Summary Generation:** Use OpenAI or equivalent LLM for summary text; convert to audio like other formats.
- **AI Show Notes:** Generate bullet points + timestamps; store alongside audio metadata.
- **Adjustable Settings:** Speed/pitch controls passed to API if supported; otherwise simulate via audio processing library.
- **Error Handling:** User notifications via shadcn `toast` when generation fails or completes.

#### 2.1 Provider-Agnostic Architecture

- **Service Boundary:** Create `web/src/server/audio/` with a `generateAudio()` service that shields UI and API routes from vendor-specific code.
- **Interface Contract:** Define a `TTSEngine` TypeScript interface (`synthesize`, `estimateCost`, `supportsFeature`) shared by adapters.
- **Adapters:**
  - **ElevenLabsAdapter:** Premium voices and persona prompts for upper-tier subscribers.
  - **DiaAdapter:** Default open-weights model (Dia-1.6B) hosted by us for standard tiers.
  - **HttpAdapter:** User-provided base URL + headers, allowing self-hosted or third-party models.
- **Queue & Storage:** Dispatcher selects the engine based on subscription tier, enqueues long-running work, stores resulting audio in object storage, and records metadata (provider, cost, voice id).
- **Observability:** Log provider selection, latency, errors, and credit consumption for each job.

### 3. Long-Form Content Handling

- **Chapter Detection:**
  - TOC parsing from document metadata.
  - AI-based sectioning when TOC missing (LLM prompt to propose structure).
  - UI for user to review/edit chapter plan before generation.
- **Track Segmentation:** Generate per-chapter audio segments; handle naming conventions and ordering.
- **Partial Generation:** Implement default behavior to generate first two chapters; CTA button to trigger remaining chapters (requires credit accounting logic).
- **Progress Tracking:** Display chapter status (pending, processing, complete) using shadcn `badge`/`progress`.

### 4. Audio Management & Library

- **Library Dashboard:** Grid/list view with filters/search; reuse shadcn `table`, `card`, `dropdown-menu`.
- **Embedded Player:** Integrate custom audio player (HTML5 `audio` + shadcn `slider` for scrub) with show notes panel.
- **Playlists:** CRUD APIs for playlist grouping; drag-and-drop ordering (consider `dnd-kit`).
- **Downloads:** Signed URL links for MP3 downloads.
- **Notifications:** Toasts and email notifications when new audio ready (optional for MVP).

### 5. Sharing & Distribution

- **Private RSS Feed:** Generate feed per user with tokenized URL; host XML under API route with caching.
- **Feed Management UI:** Display feed URL, regeneration option, instructions for major podcast apps.
- **Automation:** Whenever new audio published, update RSS XML and ping podcast directories if needed.
- **Security:** Rotate feed tokens on request, log access for monitoring.

## UI Status & Roadmap (Updated October 2025)

- **Upload Interface** (`web/src/app/upload/page.tsx`): Production-ready drag-and-drop uploads, URL extraction, format cards, and processing explainer cards are complete.
- **Audio Generation Workflow** (`web/src/app/generate/page.tsx`): Full configuration UI exists with mock data (source selection, format tabs, persona prompts, credit tracker). Requires backend wiring and sample playback integration.
- **Library Dashboard** (`web/src/app/library/page.tsx`): Search, filters, grid/list view toggle, playlists tab, and analytics overview shipped with placeholder data.
- **Settings & Profile** (`web/src/app/settings/page.tsx`, `web/src/app/profile/page.tsx`): Comprehensive account management, automation toggles, RSS controls, and profile editor implemented with client-side state.
- **Style Guide Page** (`web/src/app/style-guide/page.tsx`): Development-only showroom for theme tokens, component variants, and accessibility guidance remains available for designers/front-end engineers.
- **Gaps:** `web/src/app/billing/` lacks an implementation. Audio previews still rely on static copy; connect to generated assets post-backend.

### Upcoming UI Priorities

- **Finish Audio Generation UX polish:** Add chapter outline editor, live persona prompt validation, and sample playback once API responses exist.
- **Library Enhancements:** Wire to real data, add bulk actions, and import podcast feed status badges.
- **Settings Automation:** Persist rules to backend workers and expose RSS token management controls.

## Design System Standards (Consolidated)

- **Color Tokens:** Primary maroon `hsl(349, 83%, 48%)`, background `hsl(12, 59%, 7%)`, and accent `hsl(10, 68%, 50%)` drive gradients and glows across cards (`web/src/app/style-guide/page.tsx`).
- **Typography:** Geist Sans for headings/body, Geist Mono for code; maintain 1.55 line height and tight tracking for display text.
- **Components:** shadcn/ui primitives customised with rounded corners, glassmorphism cards, badge variants, and 300 ms ease-out animations; focus rings use 2 px offsets for accessibility.
- **Spacing & Layout:** 4 px base unit, 24–32 px component padding, 48–80 px section gaps, responsive up to `max-w-7xl` shells (`web/src/app/page.tsx`).
- **Accessibility:** All new components require WCAG AA contrast, keyboard navigation, and descriptive ARIA labelling.

## Cross-Cutting Concerns

- **Authentication & Authorization:** Protect routes; RBAC for premium features (persona prompts, extended chapters).
- **Billing & Credits:** No free plan. Introduce paid tiers that map directly to TTS providers:
  - **Standard Tier:** Access to Dia/open-source engine (baseline quality, lower cost).
  - **Pro Tier:** Adds ElevenLabs voices, persona prompts, and higher rate limits.
  - **Custom Tier:** Allows customer-supplied endpoints via the HttpAdapter; require verification and SLA agreement.
- **Credential Handling:** Read ElevenLabs API keys and Dia deployment secrets from secure environment variables or secret managers. Never commit keys (e.g., `ELEVENLABS_API_KEY`, `DIA_API_BASE_URL`). Provide per-user tokens for HttpAdapter and validate before each job.
- **Rate Limiting:** Prevent abuse on uploads/audio generation.
- **Accessibility:** Ensure shadcn components compliant (ARIA labels, keyboard nav).
- **Internationalization:** Plan for future localization; start with English but avoid hard-coded text.

## Research & Open Questions

- **ElevenLabs API:** Confirm support for persona prompts, multi-voice podcasts, streaming/polling options, per-request cost. Prototype call with representative text.
- **Alternate TTS Providers:** Evaluate fallback vendors (AWS Polly, Azure Neural Voices) for redundancy or cost management.
- **Document Parsing at Scale:** Assess whether serverless parsing suffices or dedicated worker service required; benchmark large PDFs.
- **RSS Hosting:** Validate Next.js route performance for feed delivery; consider static generation with revalidate hooks.
- **Analytics & Metrics:** Determine product analytics tooling to track PRD success metrics (activation, conversion, engagement).

## Delivery Phasing (Updated Priority)

1. **Foundation Sprint:** ✅ **COMPLETED** – Next.js scaffold, shadcn/ui integration, Tailwind theme, and shared layout components delivered.
2. **🎯 UI Development Sprint:** ✅ **COMPLETED (Oct 2025)** – Upload, generation, library, settings, profile, home, and style guide pages visualised; billing UI pending.
3. **🎤 Audio Generation Sprint:** ✅ **COMPLETED (Oct 2025)** – Provider-agnostic service, Dia + ElevenLabs adapters, BYO HTTP, and UI wiring via `/api/audio` with in-memory store. Uploads persist through `/api/uploads` (in-memory) for source selection. Credit tracking remains outstanding.
4. **Content Processing Sprint:** Planned – File parsing, chapter detection, text extraction pipelines.
5. **Database & Auth Sprint:** Planned – User management, persistence, and NextAuth.js wiring.
6. **Integration & Polish:** Planned – Hook UI to backend flows, add E2E tests, and prep deployment.

## Additional Recommendations

- ✅ **COMPLETED** - Design system established with shadcn components customized for dark maroon theme
- ✅ **COMPLETED** - Style guide documented with color tokens, typography, and component patterns
- **Testing:** Run provider contract tests with `npm run test` (Vitest) and integration flows via `/generate` UI hitting `/api/audio` to validate dispatcher selection and adapter behavior before deploying backend changes.
- Establish CI/CD (e.g., Vercel + GitHub Actions) with lint, type-check, and test gates before merging.
- Run a security/privacy review around handling user documents and generated audio.

## Current Status

### ✅ Completed
- Next.js 14+ project setup with App Router
- shadcn/ui component library integration (23+ components installed)
- Custom dark maroon theme with cinematic design
- Typography system using Geist Sans/Mono
- Responsive homepage with style guide showcase
- Theme provider with dark mode support
- Comprehensive style guide documentation
- **Upload Page**: Complete with drag-and-drop, URL extraction, file management, progress indicators
- **Reusable Components**: AppLayout, FileUploadZone, UrlInput with modern UX patterns

### 🚧 Current Priority: UI-First Development
1. ✅ **Upload Interface**: COMPLETED - Drag-and-drop file upload with URL ingestion, file management, progress indicators
2. ✅ **Audio Generation UI**: COMPLETED - Real provider calls, progress states, recent history with playback
3. 🚧 **Library Dashboard**: Audio file management, playlists, player interface (needs live data wiring)
4. **Settings Pages**: User preferences, voice settings, RSS feed management

### 🎤 Next Phase: Audio Generation (Priority #1)
1. **ElevenLabs API Integration**: Voice synthesis and persona prompts
2. **Format Generation**: Full text, summary, and podcast modes
3. **Chapter Processing**: TOC detection and AI-based segmentation
4. **Show Notes Generation**: AI-powered bullet points with timestamps

### 🔧 Final Phase: Backend Integration
1. **Database Setup**: Prisma schema for users, documents, audio metadata
2. **Authentication**: NextAuth.js with email/OAuth providers
3. **File Processing**: Document parsing pipelines (PDF, DOCX, EPUB, TXT)
4. **RSS Feed Generation**: Private feeds with secure token access

