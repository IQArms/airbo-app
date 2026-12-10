import { localStorageAdapter } from "./local-storage-adapter"; import { databaseStorageAdapter } from "./database-storage-adapter"; import type { StorageAdapter } from "./types";
export function getStorageAdapter(userId?: string): StorageAdapter { return userId ? databaseStorageAdapter(userId) : localStorageAdapter; }
