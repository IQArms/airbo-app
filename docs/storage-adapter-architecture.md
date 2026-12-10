# Storage adapter architecture

`StorageAdapter` is the platform contract. `local-storage-adapter.ts` is the only new adapter allowed to access browser storage. `database-storage-adapter.ts` maps the same contract to repositories.
