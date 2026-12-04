# Hostel Mess Board

A responsive React + Vite hostel food feedback platform with weekly menus, meal ratings, waste reporting, insights, a shared mascot, time-machine themes, interview showdown, feedback ledger, and hostile takeover rescue sequence.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Without Supabase variables, the app runs in **local preview mode** and stores ratings/reports in the browser's localStorage. It never claims those writes are remote.

## Supabase setup

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
3. Copy the project URL and publishable/anon key into `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Never put a service-role key in this app or in Vercel frontend variables. The schema enables RLS and only permits published menu reads plus intended visitor inserts.

## Vercel deployment

Import the repository into Vercel, keep the default Vite build settings (`npm run build`, output `dist`), and add the same two `VITE_` variables under Project Settings → Environment Variables. Redeploy after saving them.

## Scope

Drops 1–6 from the supplied specification are implemented. Drops 7 and 8 were not supplied and are intentionally not invented. See [`REQUIREMENTS_CHECKLIST.md`](REQUIREMENTS_CHECKLIST.md) for the honest implementation status and remaining external setup checks.
