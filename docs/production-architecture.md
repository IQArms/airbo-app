# Production architecture

Auth.js handles sessions, Prisma is the data access boundary, and PostgreSQL is the persistent store. Existing localStorage services remain available as a migration source and offline-safe fallback while the database is provisioned.
