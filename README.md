# ManuClone Project Setup

This repository now runs as a single React application from the repository root. The old `frontend` wrapper and unused FastAPI `backend` have been removed.

## Prerequisites

- Node.js 18+
- A package manager such as `pnpm`, `npm`, or `yarn`

## Setup

Install dependencies from the repository root:

```powershell
pnpm install
```

If you prefer npm or yarn, use the equivalent install command instead.

## Development

Run the app from the repository root:

```powershell
pnpm start
```

The development server starts at `http://localhost:3000`.

## Build

Create a production build from the repository root:

```powershell
pnpm build
```

## Project Structure

- `src` contains the application code
- `public` contains static assets and the HTML shell
- `plugins` contains the optional health-check plugin used by the CRACO setup
- `tests` and `test_reports` contain repository-level test artifacts
