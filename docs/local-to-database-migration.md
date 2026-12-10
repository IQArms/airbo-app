# Local to database migration

At registration, read anonymous history through the local adapter, upsert records through repositories using stable ids, then mark the migration complete per user. Re-running the import is idempotent and must not duplicate snapshots, events or completions.
