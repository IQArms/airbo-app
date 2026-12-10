# Runtime validation

## Versions

- Next.js 15.5.29
- Auth.js 5.0.0-beta.32
- Prisma CLI/client 7.10.1
- PostgreSQL 16 Alpine via Docker Compose

## Fixes applied

- Replaced the incompatible Prisma 8 RC CLI with Prisma 7.10.1 to match the client and requested migrate workflow.
- Added `prisma.config.ts` for Prisma 7 configuration.
- Reformatted the schema into valid Prisma model blocks.
- Added Docker Compose PostgreSQL and the initial migration.

## Verified

- `npx prisma validate` passes with `DATABASE_URL` set.
- `npx prisma generate` passes and emits Prisma Client 7.10.1.
- `npx prisma migrate dev --name init` applied successfully against local PostgreSQL on host port 5433.
- Next.js production build passes.
- Existing test suite passes: 17 tests.

## Environment

The host already used port 5432, so the development container maps PostgreSQL to `localhost:5433`. Use:

```powershell
$env:DATABASE_URL="postgresql://airbo:airbo@localhost:5433/airbo"
docker compose up -d
npx prisma validate
npx prisma generate
npx prisma migrate dev
```

Auth.js and repository runtime wiring remain the next production step; the existing local auth remains the compatibility layer until those server routes are connected.
