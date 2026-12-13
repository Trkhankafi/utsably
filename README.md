# UTSABLY — Starter Project

A from-scratch foundation for UTSABLY, a bilingual digital invitation marketplace and creative studio focused on Bangladesh.

## What's included in this first milestone

- Next.js App Router + TypeScript foundation
- Responsive UTSABLY landing page
- Wedding collection page with six original design directions
- Reusable template data model
- Template detail pages
- Interactive envelope-opening preview
- Starter invitation editor with editable couple names, date, venue and theme colour
- Original SVG floral assets and CSS motion for lilies, rajanigandha-inspired blossoms and petals
- Bengali/English interface toggle
- Reduced-motion support

## Not connected yet

This is the first frontend milestone, not the complete production platform. Supabase authentication/database, persistent project saving, AI provider, payment gateway, admin permissions, public publishing, RSVP storage and export pipeline still require implementation and credentials.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Routes

- `/` — UTSABLY homepage
- `/wedding` — Wedding collection
- `/templates/[slug]` — Template detail and envelope preview
- `/studio/[slug]` — Starter interactive editor

## Next development milestones

1. Supabase schema, migrations, RLS and authentication.
2. Persistent editor projects and version history.
3. Shared production renderer and reliable PNG/PDF export.
4. AI invitation generation with validated structured output.
5. Invitation publishing, RSVP and guest management.
6. Payment adapters, entitlements and protected admin dashboard.

## Important

The sample template artwork is original CSS/SVG-based starter artwork. It is a design foundation, not a finished library of professionally illustrated commercial templates. Replace or extend it with approved original assets before selling templates.
