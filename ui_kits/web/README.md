# Deep Sea Diary — Desktop Web App

> A three-column desktop web app for journaling at depth. Standard web layout (header + columns + footer) with deep-sea motifs woven in.

## Layout (1440px+ desktop, scales down to 1024)

```
┌──────────────────────────────────────────────────────────────────┐
│  HEADER  logo │ depth nav │ profile                              │
├──────────────────┬─────────────────────────────┬─────────────────┤
│  도감 SIDEBAR    │  OCEAN VIEWPORT             │  TODAY's DIARY  │
│  (collapsed list │  (depth slider + creatures, │  (composer +    │
│   of creatures   │   tinted by current depth)  │   recent entry  │
│   grouped by     │                             │   timeline)     │
│   zone)          │                             │                 │
│                  │                             │                 │
└──────────────────┴─────────────────────────────┴─────────────────┘
```

Three-column desktop layout, but the **center column is the bathymetric ocean** — depth gradient, drifting creatures, depth slider on right edge of that column. Sidebar (좌) and Today's Diary (우) are flat translucent panes over a near-black surface so they don't compete with the ocean.

## Why this works as "web standard + sea motif"
- Header, sidebars, scrollable content — looks like a normal SaaS app at a glance.
- The **ocean is a panel**, not the whole canvas — so URLs, settings, navigation behave like a web app.
- Sea motif = depth tint of center column + bioluminescent accents on chrome + creature illustrations + Playwrite NZ for English headlines.

## Files
- `index.html` — interactive desktop web app
- `web.css` — desktop-specific layout
- `Header.jsx`, `CollectionSidebar.jsx`, `OceanPanel.jsx`, `DiaryPanel.jsx`
- Reuses `assets/creatures/*` and the design system tokens

## Status
Starting point — meant for hand-off to Claude Code for production build (Next.js + Tailwind). The kit gives high-fidelity layout & component coverage, not real persistence.
