# Urban Co-Creation Platform (MVP Prototype)

A clickable MVP for validating whether citizens, NGOs, municipalities, universities and
companies can discover urban regeneration projects, review evidence, understand impact
indicators and generate reports — before any real backend is built.

## Product polish

- **Dark mode** — toggle in the top bar, persisted in `localStorage`, no flash on reload (blocking script in `app/layout.tsx`).
- **Motion** — Framer Motion entrance/stagger animations, animated sidebar active-state, hover/tap micro-interactions on buttons and cards, animated modals.
- **Loading states** — skeleton placeholders for KPI cards, charts and the evidence gallery while mock data "loads".
- **Empty states** — friendly, actionable messaging when filters return zero projects or evidence.
- **Accessibility** — visible focus rings, skip-to-content link, `aria-live` regions, labelled form fields, `role`/`aria-pressed` on toggles, reduced-motion support.
- **Responsive** — a slide-in mobile navigation drawer, fluid grids down to small phones.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS, hand-built shadcn-style UI primitives (Button, Card, Badge, Modal)
- Lucide icons, Framer Motion
- React Leaflet for the interactive map
- Recharts for impact charts
- No backend, no auth — all data lives in `lib/mock-data.ts`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it redirects to `/login`. Any email/password signs you in
(there is no real authentication).

## Pages

| Route        | Purpose |
|--------------|---------|
| `/login`     | Entry screen, sets the tone and shows headline impact numbers |
| `/dashboard` | KPI cards, planting trend, project status, quick actions, notifications |
| `/map`       | Interactive Leaflet map: project polygons, tree markers, filters, tree detail modal |
| `/evidence`  | Before/after evidence gallery with category filters and a mock upload flow |
| `/impact`    | Charts: CO₂ trend, survival by project, species distribution, monthly planting |
| `/report`    | Report type picker, project selection, live preview, mock "Generate PDF" |

## Project structure

```
app/                 route segments (one folder per page)
components/
  layout/            Sidebar, Navbar, AppShell
  ui/                 Button, Card, Badge, Modal (reusable primitives)
  dashboard/          KPICard, ProjectCard, ChartCard
  map/                MapView (Leaflet), FilterPanel, TreeDetailModal
  evidence/           GalleryCard
  report/             ReportCard
lib/
  types.ts            Shared TypeScript types
  mock-data.ts         Realistic mock dataset (projects, trees, evidence, metrics)
  utils.ts            `cn()` classname helper
```

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel — framework preset "Next.js" is auto-detected.
3. No environment variables are required.

## Notes for usability testing

This build is intentionally backend-free so testers can click through the full flow:
sign in → land on the dashboard → find a project on the map → open a tree's evidence →
read impact charts → generate a report. Every number is mock data seeded in
`lib/mock-data.ts`, so it's easy to tweak for different test scenarios.
