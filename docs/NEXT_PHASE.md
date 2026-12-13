# UTSABLY — next engineering phase

## Phase 2: backend and persistent projects

1. Create Supabase project and configure local environment variables.
2. Add SQL migrations for profiles, roles, categories, templates, template versions, projects and project versions.
3. Add RLS policies for public published templates and private user-owned projects.
4. Implement Supabase server/client helpers and authenticated session handling.
5. Seed the six wedding templates into the database with schema versions and asset references.
6. Replace static template reads with database-backed queries.
7. Implement project creation, draft persistence, autosave with revision checks and version restore.
8. Add integration tests for ownership, unauthorized access and concurrent updates.

## Phase 3: editor engine

1. Define the canonical invitation document schema with Zod.
2. Implement canvas coordinate scaling and responsive preview.
3. Add selectable element layers and property editing.
4. Add text, image, SVG decoration and background elements.
5. Add drag, resize, rotate, reorder, lock, hide, duplicate, undo and redo.
6. Store floral assets as independent elements with animation metadata.
7. Use the same renderer for editor preview and public invitation output.
8. Add deterministic static rendering for exports.

## Phase 4: AI, publishing, payments and administration

Follow the master product specification. Do not activate payments or entitlements until server-side gateway verification is implemented and tested.
