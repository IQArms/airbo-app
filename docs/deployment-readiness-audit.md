# Air-Bo deployment readiness audit

Date: 2026-12-10  
Scope: production deployment readiness only; no new product features were implemented.

## Executive verdict

**Status: Conditional / not ready for external production users yet.**

The repository is technically buildable and the local database foundation is healthy, but the authenticated product path is not yet a reliable server-backed production path. The most important remaining work is integration hardening, not new product logic.

## Validation evidence

| Check | Result | Evidence |
|---|---|---|
| `npx prisma validate` | Pass | Prisma 7.10.1 schema validated with the local PostgreSQL URL |
| `npx prisma generate` | Pass | Prisma Client 7.10.1 generated |
| `npm test` | Pass | 6 test files, 17 tests |
| `npm run build` | Pass | Next.js 15.5.29 production build; middleware compiled |
| Docker PostgreSQL | Pass locally | `postgres:16-alpine`, host port 5433, container running |
| `npm audit --omit=dev` | Not verified | npm advisory endpoint failed certificate verification in this environment |
| Working tree | Clean before audit | No implementation changes were made by this audit |

## Critical issues

### C1 — Authenticated dashboard is not database-hydrated

`app/app/page.tsx` is a client component and still reads legacy local progress and sample assessment data (`loadImportedAssessment`, `loadAssessmentHistory`, `loadProgramCompletions`, `runAssessment(sampleAssessment)`). This means an authenticated user can see fallback/sample values instead of the PostgreSQL profile and assessment state.

Impact: the core promise “register, import, then land on a populated dashboard” is not guaranteed in a fresh browser or on another device.

Required before production: server-side session → service → repository data loading, with an explicit empty state only when the database has no records.

### C2 — Handoff import is incomplete compared with the documented contract

`app/api/register/route.ts` imports the assessment result, snapshot, profile fields and one activity event inside a transaction. It does not create the RecommendationHistory record described by the handoff specification and `docs/handoff-flow-verification.md`.

Impact: recommendation history and the complete first-journey bootstrap are not persisted consistently.

Required before production: make the import transaction complete and idempotent for assessment, snapshot, recommendation history, journey root and activity bootstrap data; add a route/service integration test.

### C3 — No real end-to-end auth and handoff smoke test

The current suite is unit-level only: 17 tests across six files. There is no automated test covering register API → database transaction → Auth.js sign-in → protected dashboard session → imported data.

Impact: a successful build does not prove the highest-value conversion funnel.

Required before production: run the flow against an isolated test PostgreSQL database, including duplicate submission and import-failure cleanup behavior.

### C4 — Production environment and hosting have not been validated

The repository contains local Docker and Vercel configuration, but no real Vercel deployment or hosted PostgreSQL smoke test was performed. `.env.example` uses port 5432 while the included Docker setup maps PostgreSQL to host port 5433. `AUTH_SECRET` is a placeholder by design.

Required before production: configure a hosted database, a strong generated `AUTH_SECRET`, the production `AUTH_URL`/canonical URL, and verify migrations, callback URLs and session cookies on the deployed domain.

### C5 — Database connection strategy needs production verification

`src/lib/db/client.ts` creates a `pg` Pool at module scope and only caches the Prisma client in development. This may be acceptable on a long-lived Node process, but serverless connection behavior and pool sizing have not been validated against the target PostgreSQL provider.

Required before production: use the provider’s pooled connection URL where applicable, define pool limits/timeouts, and verify concurrent serverless requests without connection exhaustion.

### C6 — Security operations are not production-complete

Credentials use bcrypt and Zod, and route protection exists. The audit did not find evidence of rate limiting, account recovery, email verification, login monitoring, production secret rotation, or a completed dependency vulnerability review. `npm audit` could not reach the advisory endpoint because of local certificate verification failure.

Required before inviting external users: perform `npm audit` in CI, add abuse controls for registration/login, define account recovery and email-verification policy, and confirm secure cookie/HTTPS behavior on the deployed domain.

## Medium issues

- The protected matcher includes `/profile`, but no `app/profile` route is present. This is a protected dead route and should either be implemented or removed from the matcher.
- Legacy local-auth and local-progress modules remain in the codebase. They route through the adapter boundary, but authenticated pages still call them directly, which weakens the intended persistence abstraction.
- Recommendations and parts of Journey still have sample/local fallback behavior. Fallbacks are useful for anonymous mode, but must be explicitly separated from authenticated rendering.
- `AUTH_URL` is used in the example environment; deployment should confirm the exact Auth.js v5 environment convention supported by the target platform and set one canonical public URL.
- There is no documented health/readiness endpoint or operational check for database reachability.
- There is no CI workflow shown for build, tests, Prisma validation and dependency audit on every push.
- The current `lint` script uses `next lint`; verify it against the selected Next.js version because the lint command is changing across Next.js releases.
- The Docker Compose credentials are intentionally simple development credentials and must never be reused in production.

## Low-priority improvements

- Add structured server logging with request correlation IDs; avoid exposing credentials or assessment payloads in logs.
- Add database backup/restore and migration rollback procedures to the deployment runbook.
- Add monitoring for registration failures, handoff import failures and database connection errors.
- Add a health check to Docker Compose and document the expected readiness condition.
- Standardize mixed Hungarian/English UI copy before the external demonstration.

## Readiness checklist

Before a pilot deployment:

- [ ] Move dashboard, Journey, Activity and Recommendations authenticated reads to server services/repositories.
- [ ] Complete and idempotently test the handoff import, including RecommendationHistory and journey bootstrap records.
- [ ] Add end-to-end registration/login/logout/protected-route tests against isolated PostgreSQL.
- [ ] Set production `DATABASE_URL`, `AUTH_SECRET` and canonical `AUTH_URL`/Auth.js URL.
- [ ] Run Prisma migration deployment against the hosted database and verify seed policy.
- [ ] Verify pooled database connections under concurrent requests.
- [ ] Run `npm audit --omit=dev` successfully in CI and resolve high/critical findings.
- [ ] Confirm HTTPS cookies, trusted origins, callback URLs and logout behavior on the deployed domain.
- [ ] Add rate limiting and define email verification/account recovery before external users.
- [ ] Perform a real deployed smoke test from a clean browser: assessment → register → auto-login → dashboard → journey.

## Scope and limitations

This audit is based on repository inspection and local command validation. It did not deploy to Vercel, connect to a hosted PostgreSQL provider, test a real public domain, or perform a browser-based external-user auth session. Those checks require deployment credentials and should be the final release gate.

No feature code was changed as part of this audit.
