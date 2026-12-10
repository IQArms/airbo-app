# Air-Bo Production Smoke Test Report

Date: 2026-12-10
Target: `https://airbo-app.vercel.app`

## Result

**NO-GO — live deployment is stale relative to the repository.**

## External route checks

| Check | Result |
|---|---|
| `/` | HTTP 200 |
| `/assessment` | HTTP 200 |
| `/register` | HTTP 200 |
| `/login` | HTTP 200 |
| `/api/health` | HTTP 404 — blocker |
| `/admin/system` | HTTP 404 — blocker |
| `/app` | HTTP 200 response observed; authenticated redirect/session behavior still requires browser validation |
| HTTPS | Pass |

## Interpretation

The public Vercel deployment responds, but it does not contain the current `/api/health` and `/admin/system` routes that exist in the repository. This indicates that the latest production-foundation changes have not been deployed to the target project, or the URL points to a different Vercel project/deployment.

## Not validated externally

- Production PostgreSQL connectivity through the live app
- Production registration and database import
- Login/session/logout in a clean production browser
- Sentry live event
- Vercel Analytics page views
- Speed Insights Web Vitals
- Chrome/Edge/mobile full-flow testing

## Required next action

1. Connect the repository to the correct Vercel project or install/login to the Vercel CLI.
2. Set production `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL`, `NEXT_PUBLIC_APP_URL` and Sentry DSNs.
3. Deploy the current commit.
4. Re-run `/api/health` and `/admin/system`; both must return successfully.
5. Run the clean-browser assessment → registration → dashboard → logout flow.

No production data was modified by this smoke test.
