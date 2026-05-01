# Almaty Housing Analytics — Front-End

Interactive dashboard for the Almaty housing market dataset (`krisha_cleaned.csv`,
1,934 cleaned listings). Built with **React 18 + TypeScript + Vite + Tailwind +
Recharts**.

## What's inside

| Section          | Source                                  |
| ---------------- | --------------------------------------- |
| Overview KPIs    | `public/data/summary.json`              |
| Q1 — Districts   | `public/data/q1_districts.json`         |
| Q2 — Rooms       | `public/data/q2_rooms.json`             |
| Q3 — Floor level | `public/data/q3_floor_level.json`       |
| Q4 — Building    | `public/data/q4_building_type.json`     |
| Q5 — Hot streets | `public/data/q5_microdistricts.json`    |
| Q6 — Build year  | `public/data/q6_build_year.json`        |
| Correlations     | `public/data/correlations.json`         |
| Segments scatter | `public/data/listings.json`             |
| Gallery          | `public/charts/*.{png,html}`            |
| Listings table   | `public/data/listings.json`             |

## Develop

```bash
cd front
npm install
npm run dev
# open http://localhost:5173
```

## Build

```bash
npm run build
npm run preview
```

## Refresh data

The JSON files in `public/data/` are emitted by the Python analytics pipeline
in the parent directory:

```bash
cd ..
python3 export_analytics_json.py
# → writes front/public/data/*.json
```

The chart images and interactive HTML come from `python3 visualization.py`
(parent folder), which writes to `../charts/`. Sync them into the front-end
with:

```bash
cp ../charts/*.png ../charts/*.html public/charts/
```

## Architecture notes

- All data is static JSON — the front-end is a pure SPA that can ship to any
  static host (Vercel, Netlify, S3, etc.).
- Sections that use the full listings file (`Segments`, `Explorer`, `Gallery`)
  are **lazy-loaded** with `React.lazy` to keep first-paint cheap.
- Heavy filter/search work in the Explorer uses `useDeferredValue` so typing
  stays responsive as the user narrows down the table.
- Tailwind JIT keeps the CSS bundle small; chart colors live in the Tailwind
  config (`glow.violet`, `accent.500`, …) for consistency across components.
