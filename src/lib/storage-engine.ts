import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { isHeavyStorageKey, sqliteStorage } from '@/lib/sqlite-storage';

let initQueue: Promise<void> = Promise.resolve();

function mergeJsonArrays(existingJson: string, incomingJson: string): string | null {
  try {
    const existing = JSON.parse(existingJson);
    const incoming = JSON.parse(incomingJson);
    if (!Array.isArray(existing) || !Array.isArray(incoming)) {
      return null;
    }

    const existingIds = new Set<string>();
    for (const item of existing) {
      if (item && typeof item === 'object' && typeof (item as { id?: unknown }).id === 'string') {
        existingIds.add((item as { id: string }).id);
      }
    }

    const newItems = incoming.filter((item) => {
      if (!item || typeof item !== 'object') return false;
      const id = (item as { id?: unknown }).id;
      if (typeof id === 'string') {
        if (existingIds.has(id)) return false;
        existingIds.add(id);
      }
      return true;
    });

    if (newItems.length === 0) {
      return existingJson;
    }

    return JSON.stringify([...newItems, ...existing]);
  } catch {
    return null;
  }
}

/**
 * Robust mobile-first storage engine that combines the speed of synchronous
 * localStorage with SQLite (for heavy/relational data) and Capacitor Preferences
 * (for lightweight settings/theme).
 */
export const storageEngine = {
  /**
   * Called once at app startup (and on resume / native overlay save). Hydrates
   * SQLite heavy data and native Preferences into memory (localStorage) so the
   * app can run synchronously without async loading states on every view.
   * Also migrates or merges heavy keys written natively to Preferences into SQLite.
   */
  init(): Promise<void> {
    const run = initQueue.then(() => this._initInternal());
    initQueue = run.catch(() => {});
    return run;
  },

  async _initInternal(): Promise<void> {
    try {
      const isNative = Capacitor.isNativePlatform();
      const sqliteReady = isNative ? await sqliteStorage.init() : false;

      // 1. Hydrate heavy data from SQLite into memory
      const sqliteEntries = new Map<string, string>();
      if (sqliteReady) {
        const heavyEntries = await sqliteStorage.getAllHeavyEntries();
        for (const { key, value } of heavyEntries) {
          localStorage.setItem(key, value);
          sqliteEntries.set(key, value);
        }
      }

      // 2. Hydrate Preferences (and migrate/merge any legacy or natively-persisted heavy keys to SQLite)
      const { keys } = await Preferences.keys();
      for (const key of keys) {
        if (key.startsWith('reimburse_') || key.startsWith('pixel_') || isHeavyStorageKey(key)) {
          const { value } = await Preferences.get({ key });
          if (!value) continue;

          if (sqliteReady && isHeavyStorageKey(key)) {
            const existingSqliteValue = sqliteEntries.get(key);
            if (existingSqliteValue === undefined) {
              await sqliteStorage.setHeavyEntry(key, value);
              localStorage.setItem(key, value);
              sqliteEntries.set(key, value);
            } else {
              const merged = mergeJsonArrays(existingSqliteValue, value);
              if (merged !== null && merged !== existingSqliteValue) {
                await sqliteStorage.setHeavyEntry(key, merged);
                localStorage.setItem(key, merged);
                sqliteEntries.set(key, merged);
              }
            }
            // Remove migrated/merged heavy key from Preferences to keep it lightweight
            await Preferences.remove({ key });
          } else {
            const existingLocal = localStorage.getItem(key);
            const merged = existingLocal ? mergeJsonArrays(existingLocal, value) : null;
            localStorage.setItem(key, merged ?? value);
          }
        }
      }

      console.log(
        `[Storage Engine] Hydrated (${sqliteReady ? 'SQLite + Preferences' : 'Preferences/Web'}).`
      );
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('storage-hydrated'));
      }
    } catch (e) {
      console.error('[Storage Engine] Failed to sync native storage:', e);
    }
  },

  /**
   * Replaces localStorage.setItem.
   * Writes to memory immediately for fast UI, then persists asynchronously to
   * SQLite (for heavy/relational keys) or Capacitor Preferences (for settings/theme).
   */
  async set(key: string, value: string): Promise<void> {
    localStorage.setItem(key, value);
    try {
      if (Capacitor.isNativePlatform() && isHeavyStorageKey(key)) {
        await sqliteStorage.setHeavyEntry(key, value);
      } else {
        await Preferences.set({ key, value });
      }
    } catch (e) {
      console.error(`[Storage Engine] Failed to persist key ${key}:`, e);
    }
  },

  /**
   * Replaces localStorage.removeItem.
   */
  remove(key: string): void {
    localStorage.removeItem(key);
    if (Capacitor.isNativePlatform() && isHeavyStorageKey(key)) {
      sqliteStorage.removeHeavyEntry(key).catch((e) =>
        console.error(`[Storage Engine] Failed to remove SQLite key ${key}:`, e)
      );
    } else {
      Preferences.remove({ key }).catch((e) =>
        console.error(`[Storage Engine] Failed to remove key ${key}:`, e)
      );
    }
  },

  /**
   * Completely wipes all application data.
   */
  async clearAll(): Promise<void> {
    localStorage.clear();
    await Preferences.clear();
    if (Capacitor.isNativePlatform()) {
      await sqliteStorage.clearAll();
    }
  },
};
