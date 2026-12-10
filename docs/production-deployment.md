# Air-Bo production deployment runbook

## Required production environment

Set these in the hosting provider, never in Git:

- `DATABASE_URL`: hosted PostgreSQL pooled connection string
- `AUTH_SECRET`: generated high-entropy secret
- `AUTH_URL`: canonical HTTPS application URL
- `NEXT_PUBLIC_APP_URL`: canonical HTTPS application URL
- `SENTRY_DSN` and `NEXT_PUBLIC_SENTRY_DSN`: Sentry project DSNs

## Deployment sequence

1. Provision PostgreSQL and confirm SSL/connection pooling.
2. Set production environment variables for Preview and Production as appropriate.
3. Run `npx prisma migrate deploy` against the production database.
4. Deploy the Vercel project with `npm install` and `npm run build`.
5. Verify `/api/health` returns `status: ok`.
6. Smoke-test landing, assessment, registration, login, dashboard and logout from a clean browser.
7. Check `/admin/system`, Sentry, Vercel Analytics and Speed Insights.

## Rollback

Disable the deployment in the hosting provider and restore the previous application deployment. Database migrations must be forward-compatible; take a provider backup before applying a production migration.

## Local verification

```powershell
$env:DATABASE_URL="postgresql://airbo:airbo@localhost:5433/airbo"
npx prisma migrate deploy
npm run build
npm run e2e
```

The repository does not contain production credentials and therefore cannot claim a hosted deployment until these steps are run against the selected providers.
