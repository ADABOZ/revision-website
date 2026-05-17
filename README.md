# ReviseGCSE

A modern GCSE revision website built with Next.js, TypeScript, Tailwind CSS, and Supabase authentication.

## Features

- Desktop-first, fully responsive design
- Dark / light mode toggle
- Homepage with hero section
- Subject selection cards and topic question pages
- XP and streak system (local storage; ready for Supabase sync)
- User dashboard with progress tracking
- Login / signup via Supabase Auth
- SEO: metadata, Open Graph, sitemap, robots.txt
- Optimised for [Vercel](https://vercel.com) deployment

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (includes npm)
- A [Supabase](https://supabase.com) project (free tier is fine)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy `.env.example` to `.env.local` and fill in your Supabase values:

   ```bash
   cp .env.example .env.local
   ```

   | Variable | Description |
   |----------|-------------|
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL from Supabase → Settings → API |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `anon` public key |
   | `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` locally |

3. **Supabase Auth**

   In Supabase Dashboard → Authentication → URL Configuration:

   - **Site URL:** `http://localhost:3000` (or your production URL)
   - **Redirect URLs:** add `http://localhost:3000/auth/callback`

   Enable Email provider under Authentication → Providers.

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run build   # production build
npm run start   # run production build locally
npm run lint    # ESLint
```

## Deploy to Vercel

1. Push this project to GitHub (or GitLab / Bitbucket).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Vercel auto-detects Next.js. Add environment variables (same as `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` → your Vercel URL, e.g. `https://your-app.vercel.app`
4. Deploy. Update Supabase redirect URLs to include `https://your-app.vercel.app/auth/callback`.

## Project structure

```
src/
├── app/              # App Router pages & routes
├── components/       # UI, layout, home, auth, dashboard
├── data/             # Subjects, topics, questions (expand here)
├── lib/              # Supabase clients, progress/XP helpers
└── types/            # TypeScript interfaces
```

## Adding content

Edit `src/data/subjects.ts` to add subjects, topics, and questions. Placeholder questions are generated automatically for topics without custom questions.

## Licence

MIT
