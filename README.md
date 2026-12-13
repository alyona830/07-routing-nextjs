# NoteHub (Next.js, App Router)

NoteHub — a notes app built with Next.js App Router, TypeScript and CSS
Modules. Data is fetched from the public NoteHub API
(https://notehub-public.goit.study/api/docs) with Axios; client-side state is
managed with TanStack Query, including SSR prefetch + hydration on the server.

## Features

- Home page (`/`)
- Notes list with search, pagination, create and delete
  (`/notes/filter/all`)
- Filtering notes by tag with parallel and catch-all routes:
  `/notes/filter/{tag}` (`Todo`, `Work`, `Personal`, `Meeting`, `Shopping`,
  `all`)
- Note details page (`/notes/{id}`)
- Note preview in a modal via intercepting routes (`@modal/(.)notes/[id]`)
- Custom 404 page

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.local.example` to `.env.local` and set `NEXT_PUBLIC_API_TOKEN`
   (get a token via `POST /api/auth` with your email). On Vercel, add the
   same variable in Project Settings → Environment Variables.
3. Run: `npm run dev`

## Scripts

- `npm run dev` — start the dev server
- `npm run build` / `npm run start` — production build
- `npm run lint` — ESLint
- `npm run format` — format code with Prettier
