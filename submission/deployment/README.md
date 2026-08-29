# Deployment checklist

1. Install locked dependencies with `npm ci`.
2. Copy `.env.example` to `.env` and set `HOSTEL_ALLOWED_ORIGINS` to exact production frontend origins.
3. Reset/seed only in a development environment with `npm run db:reset`; preserve production database backups.
4. Start the API with `npm run dev:api` during development and serve the built SvelteKit app using the selected adapter in production.
5. Put both services behind HTTPS, keep SQLite and `uploads/` private, and run under a least-privilege account.
6. Replace all development credentials before public deployment.

The hardened working source is packaged under `submission/source/` as a snapshot of the application root source and configuration.
