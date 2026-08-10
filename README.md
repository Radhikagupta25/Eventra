# Eventra — Frontend Prototype

A high-fidelity frontend prototype for **Eventra**, a social event discovery and
group-planning platform. Built with React, Vite, Tailwind CSS, React Router DOM,
and Framer Motion. No backend — all data is local (seeded dummy data +
localStorage for plans and bookmarks).

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   Reusable UI: Navbar, Footer, EventCard, FlowerDecoration,
                 Modal, Button, FriendSelector, ExpenseRow, TimelineItem,
                 PlanSummary, FilterBar, AvatarGroup, EmptyState, etc.
  pages/         One file per route (Landing, Explore, EventDetails,
                 CreatePlan, PlanDashboard, PlanExpenses, PlanItinerary,
                 MyPlans).
  data/          dummyData.js — the single source of truth for events,
                 friends, and seeded plans. All pages read from here.
  hooks/         usePlans (localStorage-backed plan state), useBookmarks,
                 useToast.
  lib/           cn.js (class merging), format.js (currency/date),
                 settlement.js (expense-splitting simplification algorithm).
```

## Routes

| Route | Page |
|---|---|
| `/` | Landing / Discover |
| `/explore` | Event discovery with filters |
| `/events/:eventId` | Event details |
| `/plans/create/:eventId` | Create a group plan |
| `/plans/:planId` | Group plan dashboard |
| `/plans/:planId/expenses` | Expense splitting & settlement |
| `/plans/:planId/itinerary` | Shared itinerary |
| `/plans` | My plans (upcoming / past / saved) |

## Notes

- Plan and bookmark state persists in `localStorage` (`eventra:plans`,
  `eventra:bookmarks`), seeded from `SEED_PLANS` in `dummyData.js` on first load.
- Event images are placeholder photos from picsum.photos, seeded per event so
  they stay stable across reloads.
- The botanical decoration system (`FlowerDecoration.jsx`) draws hand-coded
  SVG motifs (five-petal flower, daisy, leaf cluster, curved stem, scattered
  petals) with slow Framer Motion drift — no image assets or emoji.
