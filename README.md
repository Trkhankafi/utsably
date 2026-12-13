# UTSABLY

**প্রতিটি উৎসব হোক স্মরণীয়।** A Bengali-first premium digital invitation platform for Bangladesh.

The customer-facing interface is entirely in Bengali. Source code, identifiers and documentation are in English.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript (strict, `noUncheckedIndexedAccess`)
- Tailwind CSS 3 with UTSABLY design tokens
- Zod 4 for the invitation document schema
- Self-hosted Bengali fonts via Fontsource: Hind Siliguri (UI), Tiro Bangla (display), Noto Serif Bengali (invitation body), Galada (decorative names)
- Vitest + Testing Library

Planned, not yet installed: Supabase, shadcn/ui, Playwright e2e. They will be added in the phases that need them.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local   # optional for now; nothing requires keys yet
npm run dev                  # http://localhost:3000
```

Checks:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Cinematic Bengali homepage (10 sections) |
| `/templates` | Marketplace: 14 categories, 9 filters, 5 sort orders, search (URL-synced) |
| `/templates/wedding` | Wedding collection |
| `/templates/[category]/[slug]` | Interactive preview: envelope, card, mobile, full screen, replay |
| `/studio` | Studio home: local drafts + start from a template |
| `/studio/new?template=…` | Creates a draft and opens it |
| `/studio/[projectId]` | Editor (see below) |
| `/create-with-ai` | AI page. The endpoint is an honest integration boundary: it returns 503 |
| `/pricing`, `/login`, `/dashboard`, `/about`, `/contact`, `/privacy`, `/terms` | Supporting pages |

## Architecture in one paragraph

Every invitation is a validated JSON **invitation document** (`src/schemas/invitation.ts`): canvas, event data, and an ordered list of text, decoration and shape elements in 600×840 canvas units. One renderer (`src/components/invitation/invitation-canvas.tsx`) draws that document for cards, previews and the studio. It uses DOM text with CSS container units, so Bengali conjuncts shape correctly at any size, and it has no hooks, so it also works as a Server Component. The six wedding templates (`src/features/templates/wedding-templates.ts`) are authored as documents and become the seed data when Supabase lands. Colours in documents are hex-validated, so user documents cannot inject CSS.

See `docs/IMPLEMENTATION_STATUS.md` for the progress log and `docs/SETUP_REMAINING.md` for what needs credentials.
