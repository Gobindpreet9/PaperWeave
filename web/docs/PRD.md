# PodPoiesis Product Requirements Document

- Version: 1.1
- Date: 2025-09-26
- Author: Product Team
- Status: Revised Draft

## 1. Introduction & Vision

### 1.1 Vision Statement
To empower busy professionals, lifelong learners, and content creators to consume any written content as high-quality, personalized audio, seamlessly integrated into their existing listening habits.

### 1.2 Problem Statement
Valuable knowledge is often locked in text-based formats (books, PDFs, articles, reports) that require focused screen time. People want to absorb this information while multitasking (commuting, exercising, etc.), but existing text-to-speech tools are often robotic, lack customization, and do not integrate well with popular audio platforms like podcast apps.

### 1.3 Solution
PodPoiesis is a modern SaaS platform that transforms static text into dynamic, engaging audio. It offers multiple output formats, from direct narration to multi-speaker podcasts and concise summaries. With advanced voice customization, intelligent chapter detection, and seamless integration via private RSS feeds, PodPoiesis delivers a premium, personalized listening experience.

## 2. Goals & Objectives

- **Product Goal:** Launch an MVP that validates the core user need for high-quality, persona-driven audio generation from text.
- **Business Goal:** Achieve 1,000 paid subscribers within 6 months of public launch.
- **User Experience Goal:** Achieve a user satisfaction (CSAT) score of 80% or higher for audio quality and ease of use.

## 3. Target Audience & User Personas

### Persona 1: The Busy Professional ("Alex")
- **Needs:** Stay current with industry reports, whitepapers, and long email threads without dedicated reading time.
- **Wants:** Listen to work-related content during commutes with clear, professional audio organized by project.

### Persona 2: The Lifelong Learner ("Sam")
- **Needs:** Consume non-fiction books, long-form articles, and academic papers for personal growth.
- **Wants:** Enjoyable, non-robotic listening experiences with easy chapter-by-chapter navigation and content discovery.

### Persona 3: The Content Creator ("Casey")
- **Needs:** Repurpose existing content (blog posts, newsletters) into audio for their audience.
- **Wants:** Create a branded podcast without recording/editing overhead and define specific styles or tones.

## 4. Core Features (Epics & User Stories)

### 4.1 Epic: Content Ingestion
As a user, I want multiple ways to add content so I can quickly convert text from any source.

- **User Story 1.1:** I can upload a file directly from my computer (supported: .pdf, .txt, .epub, .docx).
- **User Story 1.2:** I can paste a URL, and the app will automatically extract the main body of text from the article.

### 4.2 Epic: Audio Generation & Customization
As a user, I want to control the format and voice of my audio so it fits my listening preferences.

- **User Story 2.1:** When creating a new audio file, I can choose from three formats:
  - Full Text Audio: Direct narration of the entire content.
  - Summary Audio: AI-generated summary narrated as audio.
  - Podcast Audio: An engaging version of the content.
- **User Story 2.2:** For Podcast Audio, I can select either a single speaker or a two-speaker format (AI alternates voices by paragraph/section).
- **User Story 2.3:** I can choose a voice from a library of pre-made, high-quality voices with different styles and accents.
- **User Story 2.4:** I can adjust basic voice settings like speed and pitch.
- **User Story 2.5 (Premium):** When generating a Podcast, I can provide a text prompt to define a style or persona (e.g., "in the style of a cynical comedian," "like an enthusiastic history professor") to influence tone and delivery.
- **User Story 2.6:** When a Podcast or Summary is generated, the system also creates AI Show Notes with key bullet points and timestamps alongside the audio.

### 4.3 Epic: Long-Form Content Handling
As a user with a long document, I want the audio to be intelligently structured so I can navigate it easily.

- **User Story 3.1:** Uploading a document with a table of contents automatically identifies chapters.
- **User Story 3.2:** Audio for long-form content is generated as separate tracks for each chapter.
- **User Story 3.3:** If no ToC is detected, the app proposes a chapter structure based on headings/context, and I can approve or edit it before generation.
- **User Story 3.4:** By default, only the first two chapters are generated to save processing credits, with a clear "Generate remaining chapters" option.

### 4.4 Epic: Audio Management & Library
As a user, I want to easily manage my generated audio so I can stay organized and find what I need.

- **User Story 4.1:** I can see all generated audio files in a central library.
- **User Story 4.2:** I can play audio directly within the web app via an embedded player.
- **User Story 4.3:** I can create custom playlists to group related audio files.
- **User Story 4.4:** I can download any generated audio track as an MP3 file.

### 4.5 Epic: Sharing & Distribution
As a user, I want to listen to my audio in my favorite app so I do not have to change my habits.

- **User Story 5.1:** The app provides a unique, private RSS feed URL.
- **User Story 5.2:** I can copy this RSS feed URL and paste it into any major podcasting app (e.g., Apple Podcasts, Spotify, Pocket Casts).
- **User Story 5.3:** Any new audio I generate automatically appears as a new episode in my personal podcast feed.
## 5. Non-Functional Requirements

- **Performance:** Audio generation for a 10-page document completes in under 2 minutes; page loading times stay under 2 seconds.
- **Security:** All user-provided content and generated audio are private and encrypted at rest and in transit.
- **Scalability:** The architecture handles a 10x increase in users and audio generation requests over 6 months without significant degradation.
- **Usability:** The interface is clean, intuitive, and requires minimal onboarding for a new user to generate their first audio file.
- **Documentation Note:** Detailed UI execution status and design system references now live in `web/docs/plan.md`.

## 6. Dependencies & Open Questions

### Eleven Labs API Integration
- Determine feasibility of selecting from the pre-made voice library.
- Understand cost and performance implications at scale.

## 7. Success Metrics

- **Activation Rate:** Percent of new users who generate at least one audio file within their first session.
- **Conversion Rate:** Percent of free-tier users who upgrade to a paid plan.
- **Engagement:** Average number of audio files generated per user per month.
- **Adoption of Core Feature:** Percent of users who set up their private RSS feed.
- **API Usage (Backend):** Monitor costs and success rates from the audio generation API.

## 8. Future Considerations (Post-MVP)

- **V1.1:** Browser extension and direct integrations (Google Drive, Pocket).
- **V1.2:** Background soundscapes and intro/outro music options.
- **V2.0:** Voice cloning (requires investigation of security, consent, and ethical considerations).
- **V2.0:** Mobile application (iOS and Android).
- **V2.0:** Team accounts and collaborative features.