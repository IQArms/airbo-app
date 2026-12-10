# LocalStorage migration

On first authenticated session, read the existing Air-Bo v1 local keys, upsert by stable IDs, and mark the migration complete per user. Re-running the importer is safe because all writes use idempotent upserts.
