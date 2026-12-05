# SubLease

Managed subscription-slot leasing — own your slot, keep your account.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase Auth.

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in your Supabase project URL and anon/publishable key. Set
`NEXT_PUBLIC_SITE_URL` to the origin you use locally
(`http://localhost:3000`) or your production domain.

### 3. Create the database schema

Open the Supabase dashboard → **SQL Editor**, paste the contents of
[`supabase/migrations/20261205000000_auth_users.sql`](supabase/migrations/20261205000000_auth_users.sql),
and run it.

This creates `public.users`, enables Row Level Security, and installs the
trigger that mirrors every new `auth.users` row into a profile.

### 4. Enable email/password auth

Supabase dashboard → **Authentication** → **Sign In / Providers** →
**Email** → enable. For local testing you can turn off "Confirm email"; in
production keep confirmation on and make sure your email templates are set up.

### 5. Enable Google sign-in

1. In Google Cloud Console create an OAuth 2.0 Client ID (Web application).
2. Add this **Authorized redirect URI**:

   ```text
   https://<your-project-ref>.supabase.co/auth/v1/callback
   ```

3. In Supabase → **Authentication** → **Sign In / Providers** → **Google**,
   paste the Google Client ID and Client Secret and enable the provider.
4. In Supabase → **Authentication** → **URL Configuration**:
   - **Site URL:** `http://localhost:3000`
   - **Redirect URLs:**
     - `http://localhost:3000/api/auth/callback`
     - `https://your-production-domain.com/api/auth/callback`

### 6. Run the app

```bash
npm run dev
```

Visit `http://localhost:3000/login` or `http://localhost:3000/sign-up`.

## Authentication API

All routes live under `/api/auth` and return JSON (except OAuth redirects).

| Method | Route                | Description                                              |
| ------ | -------------------- | -------------------------------------------------------- |
| `POST` | `/api/auth/signup`   | Create an account with email, password, and full name.   |
| `POST` | `/api/auth/login`    | Sign in with email and password.                         |
| `POST` | `/api/auth/logout`   | Clear the Supabase session cookies.                      |
| `GET`  | `/api/auth/me`       | Return the signed-in user and their role/profile.        |
| `GET`  | `/api/auth/google`   | Start the Google OAuth (PKCE) flow.                      |
| `GET`  | `/api/auth/callback` | Exchange the OAuth code / email token for a session.     |

Requests and responses use the shapes below:

```jsonc
// POST /api/auth/signup
{ "fullName": "Ada Lovelace", "email": "ada@example.com", "password": "••••••••" }

// POST /api/auth/login
{ "email": "ada@example.com", "password": "••••••••" }

// Error response
{ "error": "Incorrect email or password." }
```

Sessions are stored in HTTP-only cookies by `@supabase/ssr`. `src/proxy.ts`
refreshes the session on each request, protects `/dashboard` (and `/admin`),
and redirects signed-in users away from `/login` and `/sign-up`.

### Promoting an administrator

Run this in the Supabase SQL editor (or with the service-role key):

```sql
update public.users
set role = 'admin'
where email = 'owner@example.com';
```

Server-side pages/actions can then use `requireAdmin()` from `src/lib/auth.ts`.
Customer accounts cannot change their own role: a database trigger blocks it.

## Project layout

```text
src/
  app/
    api/auth/            # signup, login, logout, me, google, callback
    login/               # sign-in page
    sign-up/             # sign-up page
    dashboard/           # protected customer dashboard
  components/auth/       # auth form + sign-out button
  lib/
    auth.ts              # Data Access Layer (getCurrentUser, requireUser, requireAdmin)
    auth/                # validation schemas + API helpers
    supabase/            # server, route-handler, and proxy clients
  proxy.ts               # session refresh + route protection
supabase/migrations/     # database schema, RLS, auth-user sync trigger
```

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build
npm run lint    # eslint
```
