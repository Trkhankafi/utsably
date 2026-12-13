# UTSABLY implementation status (progress log)

## Milestone 1: Phases 0–3 (2026-12-13)

### Phase 0: audit
The starter had about 390 lines of TSX across 13 files, defaulted to **English** with a Bengali toggle (this conflicts with the spec's Bengali-only rule), used Arial/Georgia fallbacks instead of Bengali fonts, had no schema, and had never passed `next build`.

- **Kept as ideas:** the six palettes, the envelope concept and the lily motif.
- **Replaced:** everything else, restructured into `src/`.
- **Removed:** the language toggle (`LanguageProvider`).

### Done and verified
| Area | Status | How it was verified |
| --- | --- | --- |
| Bengali-only UI, `lang="bn"` | Done | Manual review of every page; screenshots |
| Bengali fonts (self-hosted) | Done | Screenshots show correct যুক্তাক্ষর and কার/ফলা in all 4 families, including Galada names |
| Localization utils (Bengali digits, dates, Dhaka time, BDT lakh grouping, ১২/২৪ ঘণ্টা) | Done | 5 unit tests |
| Design tokens, logo, header (sticky, transparent over dark heroes), mobile menu, footer | Done | Desktop 1440 and mobile 390 screenshots |
| Invitation document schema (Zod) + shared renderer | Done | Unit tests: all 6 templates validate; CSS injection rejected |
| Botanical SVG system: lily, lily bouquet, rajanigandha, beli, marigold, marigold garland, rose, rose cluster, shiuli, leaves, lavender + 12 ornaments | Done | Screenshots |
| Animations: bloom, sway, swing, float, shimmer, draw, fade-up; drifting petals; `prefers-reduced-motion` respected | Done | Visual check; reduced-motion CSS present (not yet tested in an automated run) |
| Envelope reveal (closed → opening → rising → revealed, replay) | Done | Playwright click-through |
| Homepage, all 10 sections | Done | Full-page screenshot, no console errors |
| Six original wedding templates, each with its own palette, flowers, envelope and stage | Done | Screenshots |
| Marketplace: categories, filters, sorting, search, empty states | Done | Screenshot. Filters run on the static catalogue |
| Template preview: envelope, card, mobile, full screen, replay, sample data | Done | Screenshot |
| Studio (early): edit all fields, select elements, drag, numeric position/size/rotation, layers, hide, lock, duplicate, delete, reorder, add 15 decorations + text, per-element animation, animations on/off, undo/redo (buttons + Ctrl+Z), autosave, envelope preview, mobile bottom sheet | Done | Playwright: edit, autosave, drag, undo, reload persistence, preview |

### Not done (honest list)
- **Persistence is browser-local only (localStorage).** Drafts don't sync across devices. Supabase projects arrive in Phase 7.
- **Studio:** no resize or rotate handles on the canvas (numeric fields only), no image upload, no snapping or guides, no zoom.
- **No PNG/PDF export yet.** The renderer is ready for it; the export pipeline still has to be built and tested with Bengali shaping.
- **AI, auth, payments, publishing/RSVP and admin:** UI boundaries only. `/api/ai/generate` returns 503 and states that honestly.
- **Marketplace data is static,** not yet database-backed.
- **Placeholder content to replace before launch:** pricing (৳৪৯৯ / ৳৫৪৯ / ৳১,৪৯৯), contact email, social links, privacy policy and terms (stubs).
- **Not yet tested:** Lighthouse/Core Web Vitals, Playwright e2e suite, real Android devices.

### Tests executed
- `npm run typecheck`: pass
- `npm run lint`: pass (0 warnings)
- `npm test`: 9/9 pass
- `npm run build`: pass, 23 routes, homepage first-load JS 152 kB
- Playwright scripted flows (ad hoc, not yet in repo): studio create → edit → autosave → drag → undo → reload → preview; no console errors on any page visited
