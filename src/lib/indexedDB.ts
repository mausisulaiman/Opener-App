/**
 * IndexedDB Persistence Layer
 *
 * Advanced data persistence beyond localStorage
 */

import { openDB, DBSchema, IDBPDatabase } from 'idb';

/**
 * Database schema
 */
interface OpenerDB extends DBSchema {
  openings: {
    key: string;
    value: {
      id: string;
      data: any;
      timestamp: number;
    };
    indexes: {
      'by-timestamp': number;
    };
  };
  applications: {
    key: string;
    value: {
      id: string;
      data: any;
      timestamp: number;
    };
    indexes: {
      'by-timestamp': number;
    };
  };
  drafts: {
    key: string;
    value: {
      id: string;
      type: 'opening' | 'application' | 'message';
      data: any;
      timestamp: number;
    };
    indexes: {
      'by-type': string;
      'by-timestamp': number;
    };
  };
  cache: {
    key: string;
    value: {
      key: string;
      data: any;
      timestamp: number;
      expiresAt: number;
    };
    indexes: {
      'by-expiry': number;
    };
  };
}
const DB_NAME = 'opener-db';
const DB_VERSION = 1;
let dbInstance: IDBPDatabase<OpenerDB> | null = null;

/**
 * Initialize database
 */
export async function initDB(): Promise<IDBPDatabase<OpenerDB>> {
  if (dbInstance) return dbInstance;
  dbInstance = await openDB<OpenerDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Openings store
      if (!db.objectStoreNames.contains('openings')) {
        const openingsStore = db.createObjectStore('openings', {
          keyPath: 'id'
        });
        openingsStore.createIndex('by-timestamp', 'timestamp');
      }

      // Applications store
      if (!db.objectStoreNames.contains('applications')) {
        const applicationsStore = db.createObjectStore('applications', {
          keyPath: 'id'
        });
        applicationsStore.createIndex('by-timestamp', 'timestamp');
      }

      // Drafts store
      if (!db.objectStoreNames.contains('drafts')) {
        const draftsStore = db.createObjectStore('drafts', {
          keyPath: 'id'
        });
        draftsStore.createIndex('by-type', 'type');
        draftsStore.createIndex('by-timestamp', 'timestamp');
      }

      // Cache store
      if (!db.objectStoreNames.contains('cache')) {
        const cacheStore = db.createObjectStore('cache', {
          keyPath: 'key'
        });
        cacheStore.createIndex('by-expiry', 'expiresAt');
      }
    }
  });
  return dbInstance;
}

/**
 * Cache operations
 */
export const cache = {
  async set(key: string, data: any, ttl: number = 3600000) {
    const db = await initDB();
    await db.put('cache', {
      key,
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl
    });
  },
  async get<T = any>(key: string): Promise<T | null> {
    const db = await initDB();
    const entry = await db.get('cache', key);
    if (!entry) return null;

    // Check if expired
    if (entry.expiresAt < Date.now()) {
      await db.delete('cache', key);
      return null;
    }
    return entry.data as T;
  },
  async delete(key: string) {
    const db = await initDB();
    await db.delete('cache', key);
  },
  async clear() {
    const db = await initDB();
    await db.clear('cache');
  },
  async clearExpired() {
    const db = await initDB();
    const tx = db.transaction('cache', 'readwrite');
    const index = tx.store.index('by-expiry');
    const now = Date.now();
    let cursor = await index.openCursor(IDBKeyRange.upperBound(now));
    while (cursor) {
      await cursor.delete();
      cursor = await cursor.continue();
    }
    await tx.done;
  }
};

/**
 * Drafts operations
 */
export const drafts = {
  async save(id: string, type: 'opening' | 'application' | 'message', data: any) {
    const db = await initDB();
    await db.put('drafts', {
      id,
      type,
      data,
      timestamp: Date.now()
    });
  },
  async get(id: string) {
    const db = await initDB();
    return await db.get('drafts', id);
  },
  async getByType(type: 'opening' | 'application' | 'message') {
    const db = await initDB();
    return await db.getAllFromIndex('drafts', 'by-type', type);
  },
  async delete(id: string) {
    const db = await initDB();
    await db.delete('drafts', id);
  },
  async clear() {
    const db = await initDB();
    await db.clear('drafts');
  }
};

/**
 * Openings operations
 */
export const openings = {
  async save(id: string, data: any) {
    const db = await initDB();
    await db.put('openings', {
      id,
      data,
      timestamp: Date.now()
    });
  },
  async get(id: string) {
    const db = await initDB();
    const entry = await db.get('openings', id);
    return entry?.data;
  },
  async getAll() {
    const db = await initDB();
    const entries = await db.getAll('openings');
    return entries.map(entry => entry.data);
  },
  async delete(id: string) {
    const db = await initDB();
    await db.delete('openings', id);
  },
  async clear() {
    const db = await initDB();
    await db.clear('openings');
  }
};

/**
 * Applications operations
 */
export const applications = {
  async save(id: string, data: any) {
    const db = await initDB();
    await db.put('applications', {
      id,
      data,
      timestamp: Date.now()
    });
  },
  async get(id: string) {
    const db = await initDB();
    const entry = await db.get('applications', id);
    return entry?.data;
  },
  async getAll() {
    const db = await initDB();
    const entries = await db.getAll('applications');
    return entries.map(entry => entry.data);
  },
  async delete(id: string) {
    const db = await initDB();
    await db.delete('applications', id);
  },
  async clear() {
    const db = await initDB();
    await db.clear('applications');
  }
};

/**
 * Clear all data
 */
export async function clearAllData() {
  const db = await initDB();
  await Promise.all([db.clear('openings'), db.clear('applications'), db.clear('drafts'), db.clear('cache')]);
}

/**
 * Get database size estimate
 */
export async function getStorageEstimate() {
  if ('storage' in navigator && 'estimate' in navigator.storage) {
    return await navigator.storage.estimate();
  }
  return null;
}

/**
 * Export all data
 */
export async function exportAllData() {
  const db = await initDB();
  const [openingsData, applicationsData, draftsData, cacheData] = await Promise.all([db.getAll('openings'), db.getAll('applications'), db.getAll('drafts'), db.getAll('cache')]);
  return {
    openings: openingsData,
    applications: applicationsData,
    drafts: draftsData,
    cache: cacheData,
    exportedAt: new Date().toISOString()
  };
}

/**
 * Import data
 */
export async function importData(data: any) {
  const db = await initDB();
  const tx = db.transaction(['openings', 'applications', 'drafts', 'cache'], 'readwrite');
  if (data.openings) {
    for (const item of data.openings) {
      await tx.objectStore('openings').put(item);
    }
  }
  if (data.applications) {
    for (const item of data.applications) {
      await tx.objectStore('applications').put(item);
    }
  }
  if (data.drafts) {
    for (const item of data.drafts) {
      await tx.objectStore('drafts').put(item);
    }
  }
  if (data.cache) {
    for (const item of data.cache) {
      await tx.objectStore('cache').put(item);
    }
  }
  await tx.done;
}