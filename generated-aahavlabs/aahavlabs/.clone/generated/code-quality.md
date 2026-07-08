# Code Quality Report

App: `app`
Quality: **80.6/100**

## Summary

- 41 files · 918 tags · 3190 arb px/rem · 2022 decimal · 4535 breakpoints · 0 arb bands · 0 cases · 0 slots
- component modules: 30; total tags: 911; data-cid in generated validation tree: 1330; data-ditto-id: 0

## Recipes

### recipe-001 · card-grid · confidence 0.87

- model: cards; items: 2; root: `n54`; item parent: `n62`
- 1 files · 64 tags · 287 arb px/rem · 186 decimal · 436 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/sections/vision-to-reality-section.tsx`
- notes: no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints

### recipe-002 · card-grid · confidence 0.87

- model: cards; items: 2; root: `n118`; item parent: `n126`
- 2 files · 56 tags · 248 arb px/rem · 151 decimal · 349 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/ditto.css`, `src/app/sections/commitment-to-quality-section.tsx`
- notes: no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints

### recipe-003 · feature-grid · confidence 1

- model: features; items: 6; root: `n174`; item parent: `n181`
- 5 files · 60 tags · 97 arb px/rem · 58 decimal · 169 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/_cids.ts`, `src/app/ditto.css`, `src/app/page.tsx`, `src/app/sections/feature-grid-section.tsx`, `src/app/sections/feature-grid-section2.tsx`
- notes: uses per-instance style override plumbing; no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints

### recipe-004 · gallery-showcase · confidence 0.9

- model: none; items: 6; root: `n224`; item parent: `n232`
- 3 files · 193 tags · 834 arb px/rem · 505 decimal · 1060 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/ditto.css`, `src/app/page.tsx`, `src/app/sections/gallery-showcase-section.tsx`
- notes: uses per-instance style override plumbing; no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints

### recipe-005 · logo-cloud · confidence 0.97

- model: logos; items: 6; root: `n224`; item parent: `n399`
- 2 files · 167 tags · 827 arb px/rem · 500 decimal · 1048 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/_cids.ts`, `src/app/sections/gallery-showcase-section.tsx`
- notes: uses per-instance style override plumbing; no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints

### recipe-006 · card-grid · confidence 0.82

- model: cards; items: 2; root: `n524`; item parent: `n531`
- 2 files · 26 tags · 54 arb px/rem · 30 decimal · 91 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/ditto.css`, `src/app/sections/frameworks-we-use-section.tsx`
- notes: no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints; low-confidence recipe; report-only for now

### recipe-007 · feature-grid · confidence 0.95

- model: features; items: 4; root: `n550`; item parent: `n565`
- 5 files · 60 tags · 97 arb px/rem · 58 decimal · 169 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/_cids.ts`, `src/app/ditto.css`, `src/app/page.tsx`, `src/app/sections/feature-grid-section.tsx`, `src/app/sections/feature-grid-section2.tsx`
- notes: uses per-instance style override plumbing; no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints

### recipe-008 · cta-band · confidence 0.7

- model: none; items: n/a; root: `n980`; item parent: `none`
- 1 files · 36 tags · 186 arb px/rem · 116 decimal · 259 breakpoints · 0 arb bands · 0 cases · 0 slots
- files: `src/app/sections/cta-section.tsx`
- notes: uses per-instance style override plumbing; no arbitrary breakpoint bands in matched files; contains frozen non-integer arbitrary measurements; responsive logic uses named breakpoints; low-confidence recipe; report-only for now

## Hotspots

- `src/app/sections/faq-section.tsx`: 1 files · 298 tags · 795 arb px/rem · 568 decimal · 1183 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/gallery-showcase-section.tsx`: 1 files · 167 tags · 827 arb px/rem · 500 decimal · 1048 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/vision-to-reality-section.tsx`: 1 files · 64 tags · 287 arb px/rem · 186 decimal · 436 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/commitment-to-quality-section.tsx`: 1 files · 56 tags · 248 arb px/rem · 151 decimal · 349 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/cta-section.tsx`: 1 files · 36 tags · 186 arb px/rem · 116 decimal · 259 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/development-process-section.tsx`: 1 files · 68 tags · 177 arb px/rem · 85 decimal · 242 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/header.tsx`: 1 files · 19 tags · 112 arb px/rem · 81 decimal · 144 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/feature-grid-section2.tsx`: 1 files · 25 tags · 74 arb px/rem · 41 decimal · 127 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/hero-section.tsx`: 1 files · 14 tags · 52 arb px/rem · 33 decimal · 82 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/sections/frameworks-we-use-section.tsx`: 1 files · 26 tags · 54 arb px/rem · 30 decimal · 91 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/components/feature-card.tsx`: 1 files · 7 tags · 46 arb px/rem · 31 decimal · 65 breakpoints · 0 arb bands · 0 cases · 0 slots
- `src/app/_styles.ts`: 1 files · 0 tags · 37 arb px/rem · 28 decimal · 54 breakpoints · 0 arb bands · 0 cases · 0 slots
