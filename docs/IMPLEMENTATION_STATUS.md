# UTSABLY implementation status

## Milestone 1 — source foundation and wedding experience

### Implemented in this starter
- Next.js App Router + TypeScript project structure.
- UTSABLY brand styling and responsive site navigation.
- Homepage with brand introduction, collection preview, floral identity and how-it-works sections.
- Wedding collection page with six template concepts and client-side search/free/premium filters.
- Template detail routes.
- Interactive envelope open/close preview.
- Bengali/English interface toggle for the implemented pages.
- Starter Studio route with live editable names, date, venue, invitation copy and accent colour.
- Original inline SVG lily and rajanigandha-inspired illustrations.
- Standalone original SVG starter assets for lily, rajanigandha, marigold and beli.
- CSS floral movement, falling petals, envelope reveal and reduced-motion fallback.

### Intentionally not implemented yet
- Supabase project connection, migrations, database-backed template catalog and RLS.
- Authentication and user accounts.
- Persistent project saving, autosave and version history.
- Production-grade layer-based visual editor and drag/resize controls.
- Shared production rendering pipeline for editor, published pages and exports.
- PNG/PDF export.
- AI provider integration and usage metering.
- Published invitation pages, unique slugs, RSVP and guest management.
- Payment gateway, order verification and entitlements.
- Admin dashboard and audit logging.
- Production email, analytics, monitoring and deployment configuration.

### Known limitation
The current Studio is an interactive starter editor, not the complete editor described in the product specification. The Save Draft action explicitly explains that persistent saving is not connected. The six designs are original CSS/SVG starter compositions and should be upgraded with professionally illustrated, individually art-directed assets before commercial launch.

## Validation
- TypeScript/TSX syntax transpilation check: passed for all 16 TypeScript files.
- Full Next.js build: not run because dependency installation timed out in the build environment. Run `npm install` and `npm run build` locally before deployment.
