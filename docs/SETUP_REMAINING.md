# What the owner must provide

| Feature | You need | Then we build |
| --- | --- | --- |
| Accounts, cloud drafts, publishing, RSVP | A Supabase project: URL, anon key, service-role key (server-only) | Migrations + RLS (profiles, templates, projects, project_versions, published_invitations, rsvp_responses…), auth, `/dashboard` |
| Google login | Google OAuth client configured in Supabase | Login button |
| AI generator | An API key from the chosen provider | Provider-independent service with Zod-validated structured output, rate limits, usage records |
| Payments | A merchant account with SSLCOMMERZ and/or bKash/Nagad. This usually needs a trade license and a bank account | Checkout, server-side verification, webhooks, entitlements |
| Production domain | Domain + Vercel project | `NEXT_PUBLIC_SITE_URL`, OG images |
| Launch content | Final prices, support email, social links, legal text reviewed by a qualified person | Replace the `TODO(owner)` markers in the code |

Payments must never be activated from a browser callback. Verification happens server-side only.
