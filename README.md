# Trade Proof MVP (HVAC)

Trade Proof helps HVAC employers evaluate technician readiness before hire.

## Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Setup
1. Install dependencies: `npm install`
2. Run schema migration in Supabase SQL editor: `supabase/migrations/001_initial_schema.sql`
3. Run seed script: `supabase/seed.sql`
4. Start local server: `npm run dev`

## Implemented Routes
- `/`
- `/admin/login`
- `/admin`
- `/admin/invites/new`
- `/admin/submissions`
- `/admin/submissions/[id]`
- `/admin/reports/[submissionId]`
- `/assessment/[inviteToken]`

## First Admin User
Create a user in Supabase Auth dashboard, then insert a profile row into `profiles` with the same `auth.users.id`.

## Test Candidate Flow
1. Sign in at `/admin/login`.
2. Create invite at `/admin/invites/new`.
3. Open the candidate link `/assessment/[inviteToken]` in private browser.
4. Submit answers.
5. Review at `/admin/submissions/[id]`.
6. Generate report at `/admin/reports/[submissionId]`.
