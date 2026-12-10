# Persistence routing

Anonymous sessions use `localStorageAdapter`; authenticated sessions pass a user id to `getStorageAdapter` and use repository-backed PostgreSQL persistence. Feature code consumes `PersistenceService`, not a storage implementation.

```text
UI → Feature Service → PersistenceService → StorageAdapter → LocalStorage
UI → Feature Service → PersistenceService → StorageAdapter → Repository → Prisma → PostgreSQL
```
