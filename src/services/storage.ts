import { openDB, type IDBPDatabase } from 'idb';

const DB_NAME = 'refik-local-db';
const DB_VERSION = 1;
const BLOB_STORE = 'blobs';

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb(): Promise<IDBPDatabase> | null {
  if (typeof indexedDB === 'undefined') return null;
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(BLOB_STORE)) {
          db.createObjectStore(BLOB_STORE);
        }
      },
    });
  }
  return dbPromise;
}

const memoryBlobs = new Map<string, string>();

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(`refik_${key}`);
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`refik_${key}`, JSON.stringify(value));
    } catch {
      // Ignore quota errors in restricted WebViews
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(`refik_${key}`);
    } catch {
      // Ignore
    }
  },

  async setBlob(key: string, dataUrl: string): Promise<void> {
    memoryBlobs.set(key, dataUrl);
    const db = getDb();
    if (!db) return;
    try {
      const conn = await db;
      await conn.put(BLOB_STORE, dataUrl, key);
    } catch {
      // Keep in-memory fallback
    }
  },

  async getBlob(key: string): Promise<string | null> {
    if (memoryBlobs.has(key)) return memoryBlobs.get(key) ?? null;
    const db = getDb();
    if (!db) return null;
    try {
      const conn = await db;
      const val = (await conn.get(BLOB_STORE, key)) as string | undefined;
      if (val) memoryBlobs.set(key, val);
      return val ?? null;
    } catch {
      return null;
    }
  },

  async deleteBlob(key: string): Promise<void> {
    memoryBlobs.delete(key);
    const db = getDb();
    if (!db) return;
    try {
      const conn = await db;
      await conn.delete(BLOB_STORE, key);
    } catch {
      // Ignore
    }
  },

  async clearAll(): Promise<void> {
    try {
      const keys = Object.keys(localStorage).filter((k) => k.startsWith('refik_'));
      keys.forEach((k) => localStorage.removeItem(k));
    } catch {
      // Ignore
    }
    memoryBlobs.clear();
    const db = getDb();
    if (!db) return;
    try {
      const conn = await db;
      await conn.clear(BLOB_STORE);
    } catch {
      // Ignore
    }
  },
};
