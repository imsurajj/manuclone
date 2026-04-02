# Noctra

Noctra is a dark, chat-first SaaS prototype for founders. The app is designed around a fast conversation surface, lightweight task history, and a clean dashboard shell that can grow into a personal assistant product.

## What It Does

- Chat-first assistant experience with new chat creation and chat history.
- Mobile-friendly layout with a fixed header, sticky composer, and sidebar navigation.
- Simple branding with a shared SVG logo and favicon.
- Notification, profile, and upgrade controls in the top navigation.
- Auth page with a centered login flow and minimal visual noise.

## Current Pages

- `/` Landing page
- `/login` Auth page
- `/pricing` Pricing page
- `/features` Features page
- `/memory` Public memory page
- `/integrations` Public integrations page
- `/app` Main chat experience
- `/app/memory` In-app memory view
- `/app/integrations` In-app integrations view

## Current UI Structure

- `src/pages/ChatPage.jsx` contains the main chat shell, top navigation, notifications, profile menu, and upgrade modal.
- `src/components/Sidebar.jsx` handles the app sidebar, chat history, and sidebar navigation.
- `src/components/ChatInput.jsx` contains the reusable composer used in the chat experience.
- `src/pages/LoginPage.jsx` contains the centered auth screen.
- `src/pages/PricingPage.jsx` contains the pricing comparison view.

## Planned Context System

The next major product direction is a founder memory system built around Appwrite.

The idea is to let users store:

- Files
- Docs
- Social links
- Notes
- Decisions
- People
- Company context

The assistant should then answer questions using the user’s own stored context, not just the live chat thread.

## Suggested Appwrite Model

- `Storage` for raw uploads, screenshots, PDFs, and other original assets.
- `Database` for source records, extracted text, chunks, metadata, and ownership.
- `Functions` for parsing, OCR, link fetching, chunking, and re-indexing.
- `Permissions` to keep personal, company, and client data isolated.

## Content Chunking Direction

- Files should be stored as raw source plus extracted text.
- PDFs and docs should chunk by headings, sections, and paragraphs.
- Images should run through OCR first, then chunk the text output.
- Spreadsheets should chunk by sheet and row groups.
- Social links should be broken into profile metadata, posts, threads, and other public text blocks.
- Every chunk should keep a source reference so answers can be traced back.

## Local Development

Install dependencies:

```powershell
pnpm install
```

Run the app:

```powershell
pnpm start
```

Build for production:

```powershell
pnpm build
```

## Tech Stack

- React 19
- React Router
- Tailwind CSS
- CRACO
- Lucide icons
- Radix UI primitives

## Notes

- This repository is currently frontend-first.
- The memory and source-indexing system is planned for an Appwrite-backed implementation.
- The chat UI is intentionally kept minimal so it can evolve into a more useful founder assistant product.
