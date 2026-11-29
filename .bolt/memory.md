# Project memory

## Product intent & audience

- Travel/tourism content platform (likely Romanian-language) featuring destinations, hotels, restaurants, events, local products, bike routes, and user reviews.
- Content is managed by admins; authenticated users can submit reviews; anonymous users can read all content but cannot write.

## Brand personality & voice

- User communicates in Romanian; project content likely Romanian.
- Security-conscious, pragmatic, production-oriented.

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS, Lucide React icons, React hooks.
- No additional UI/theme/icon packages unless explicitly requested.
- Design goal: beautiful, non-cookie-cutter, production-worthy pages.

## Decisions, constraints & rationale

- Backend: Supabase with PostgreSQL and RLS (Row-Level Security) policies.
- RLS policy model:
  - SELECT is public (anon + authenticated) for all content tables.
  - INSERT/UPDATE/DELETE on destinations, hotels, restaurants, events, local_products, bike_routes restricted to `is_admin()` (profiles.role = 'admin').
  - reviews: INSERT only for authenticated users (`auth.uid() = user_id`); UPDATE/DELETE only for author or admin.
  - `reviews.user_id` column added (default `auth.uid()`) to anchor author-based policies.
  - profiles: existing self-row policies kept; trigger added to block self-modification of `role` column; role forced to `'user'` on registration; only existing admins can assign roles.
- Admin `is_admin()` function changed to SECURITY INVOKER; trigger function execution revoked (not called directly).
- First admin account must be designated manually in the database (service-level), not via the app UI.
- Previous "partner" write paths on events/local_products were removed in favor of admin-only writes.

## Open questions & assumptions

- Whether a "propose content + admin approval" workflow is needed for non-admin users (e.g. partners) now that direct writes are admin-only.
- Whether existing public content-submission forms in the frontend need reworking or removal.
- Bootstrap process for first admin account not yet defined in-app (manual DB update required).