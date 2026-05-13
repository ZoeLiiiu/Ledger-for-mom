# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (http://localhost:5173)
npm run build      # TypeScript check + Vite production build → dist/
npm run preview    # Preview production build locally
```

No test suite is configured. Verify changes by running `npm run build` (zero TS errors required), then visually test in the browser with mobile viewport (375×667).

## Architecture

Single-page React + TypeScript bookkeeping app. No backend — all data in IndexedDB via Dexie.js.

**Data flow:** Components call exported functions from `src/db/index.ts` directly (no API layer). The `useMonthlyData` hook in `src/hooks/useRecords.ts` coordinates: it fetches records/categories/balance, derives summary from records via `computeSummary()`, and exposes `handleAdd`/`handleDelete` that re-fetch after mutation.

**Two tables (IndexedDB):** `records` (id, type, amount, categoryId, date, note, createdAt) and `categories` (id, name, type, icon, sortOrder, isPreset). Preset categories are seeded on first launch via `db.seedCategories()` in `App.tsx`.

**Routing:** HashRouter with 3 routes — `/` (RecordPage), `/stats` (StatsPage), `/categories` (CategoryPage). Bottom TabBar navigates between them.

**Shared utilities** in `src/types/index.ts`: `formatCurrency(n)`, `RECORD_TYPES` constant. Shared components: `TypeToggle` (expense/income toggle used in 3 places), `LoadingSpinner`.

**Dexie query pattern:** `db.records.where('date').startsWith(monthPrefix(year, month))` filters records by YYYY-MM prefix. Helper `monthPrefix()` lives in `db/index.ts`.
