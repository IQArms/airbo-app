# Platform v1 to production

Pilot tag: `airbo-v0.3-pilot-ready`. Provision PostgreSQL, copy `.env.example` to `.env`, run Prisma generate/migrate, configure Auth.js secrets, then enable repository-backed services route by route. Do not remove localStorage until production data parity is verified.
