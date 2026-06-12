# Frontend Project Documentation

## Overview

This document describes the frontend application in this repository. The frontend is a Next.js + TypeScript project implementing the social feed UI for the application.

**Location:** `frontend/`

**Tech stack:** Next.js, React, TypeScript, CSS (Bootstrap + custom styles)

---

## Project Structure (key files)

- `package.json` — npm scripts and dependencies
- `next.config.ts` — Next.js configuration
- `tsconfig.json` — TypeScript configuration
- `public/` — static assets (images, fonts, JS, CSS)
- `src/pages/` — Next.js pages
  - `index.tsx` — Landing / home page
  - `feed.tsx` — Feed page (main social timeline)
  - `login.tsx` — Login page
  - `registration.tsx` — Registration page
  - `api/hello.ts` — example API route
- `src/components/` — Reusable UI components
  - `feedtextarea.tsx`, `timelinepost.tsx`, `leftsidebar.tsx`, `rightsidebar.tsx`, `stories.tsx`, `peoplesuggested.tsx`, `friendssidebar.tsx`, `eventscard.tsx`, `modeswitcher.tsx`
- `src/context/AuthContext.tsx` — Authentication context provider
- `src/lib/api.ts` — client-side API helpers (fetch wrappers)
- `src/models/` — lightweight UI model types
- `src/styles/` — CSS modules and global styles

---

## Setup & Run (development)

Prerequisites:
- Node.js (16+ recommended)
- npm or yarn
- Backend running at expected API URL (see API Integration)

Install dependencies:

```bash
cd frontend
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm start
```

Open: http://localhost:3000

---

## Important npm scripts (from `package.json`)

- `dev` — Start Next.js dev server
- `build` — Compile production build
- `start` — Start production server (after build)
- `lint` — Run linter (if configured)
- `format` — Run code formatting (if configured)

(See `package.json` for the exact script names and any additional scripts.)

---

## Environment variables

Typical variables used by the frontend (use `.env.local` for local dev):

- `NEXT_PUBLIC_API_URL` — Base URL for backend API (e.g., `http://localhost:4000`)
- `NEXT_PUBLIC_SENTRY_DSN` — Optional, for error monitoring

Example `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

---

## Authentication flow

- `AuthContext` stores the authenticated user and tokens
- Login/registration pages call backend auth endpoints
- Refresh token handling lives in backend; frontend should request refresh via API when 401 occurs

---

## API integration

The frontend expects a backend REST API. Key routes (implemented in `backend/src/routes/`) include:

- `/auth/login` — POST credentials, receive access token
- `/auth/register` — POST registration data
- `/posts` — GET feed posts, POST new post
- `/posts/:id/comments` — GET/POST comments
- `/posts/:id/likes` — POST like/unlike
- `/users/:id` — GET user profile

Set `NEXT_PUBLIC_API_URL` to the backend base URL. Use `src/lib/api.ts` to centralize request logic and attach Authorization headers.

---

## Components & Conventions

- Components are in `src/components/` and follow PascalCase filenames.
- Presentational components are stateless where possible; data fetching happens in pages or context providers.
- Reusable UI: small focused components (e.g., `TimelinePost`, `FeedTextarea`) compose into pages.
- CSS: Uses global Bootstrap + custom CSS modules in `src/styles/` for component-level styles.

---

## Styling & Assets

- Global and vendor CSS in `public/assets/css/` and `src/styles/`
- Fonts located under `public/assets/fonts/`
- Custom client JS (e.g., small UI helpers) in `public/assets/js/`

Guidelines:
- Prefer CSS modules for component styles to avoid global leakage
- Keep global CSS minimal; use utility classes and component modules

---

## TypeScript Tips

- Use the generated types where available and keep `src/models/` synchronized with backend shapes.
- Add `strict` checks in `tsconfig.json` to catch issues early.

---

## Testing & Linting

If tests are present, run them with:

```bash
npm test
```

Run linter/formatter (if configured):

```bash
npm run lint
npm run format
```

---

## Deployment

A typical production deployment steps:

1. Build static assets: `npm run build`
2. Serve via Node (`npm start`) or export static site if supported (`next export`)
3. Use environment variables in your hosting platform to set `NEXT_PUBLIC_API_URL`

Suggested hosts: Vercel (Next.js first-class), Netlify (static export), any Node hosting for server-side rendering.

---

## Troubleshooting

- Blank page / runtime errors: check browser console and terminal output from `npm run dev`
- API errors: confirm `NEXT_PUBLIC_API_URL` and backend server are reachable
- Type errors: run `npm run build` to reproduce TypeScript issues locally

---

## Contribution guidelines

- Follow existing folder & component patterns
- Run lint & format before committing
- Document new environment variables in this file

---

## References

- Next.js docs: https://nextjs.org/docs
- React docs: https://reactjs.org/
- Prisma backend: see `backend/PRISMA` and `backend/ORM_DATABASE_MIGRATION.md`

---

**Last updated:** 2026-06-11
