// Offline storage utilities for PWA functionality

export interface StoredData {
  key: string;
  value: unknown;
  timestamp: number;
}

const STORAGE_PREFIX = "sinai_offline_";
const QUEUE_PREFIX = "sinai_queue_";

/**
 * Store data in IndexedDB with timestamp
 */
export const setOfflineData = async (key: string, value: unknown): Promise<void> => {
  try {
    const data: StoredData = {
      key,
      value,
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to store offline data:", error);
  }
};

/**
 * Retrieve data from offline storage
 */
export const getOfflineData = (key: string): unknown | null => {
  try {
    const data = localStorage.getItem(STORAGE_PREFIX + key);
    if (!data) return null;
    const parsed = JSON.parse(data) as StoredData;
    return parsed.value;
  } catch (error) {
    console.error("Failed to retrieve offline data:", error);
    return null;
  }
};

/**
 * Check if data is stale (older than maxAgeSeconds)
 */
export const isDataStale = (key: string, maxAgeSeconds: number = 3600): boolean => {
  try {
    const data = localStorage.getItem(STORAGE_PREFIX + key);
    if (!data) return true;
    const parsed = JSON.parse(data) as StoredData;
    const age = (Date.now() - parsed.timestamp) / 1000;
    return age > maxAgeSeconds;
  } catch {
    return true;
  }
};

/**
 * Queue an action for when connection is restored
 */
export const queueAction = (id: string, action: unknown): void => {
  try {
    const queue: unknown[] = JSON.parse(localStorage.getItem(QUEUE_PREFIX + "actions") || "[]");
    queue.push({
      id,
      action,
      timestamp: Date.now(),
    });
    localStorage.setItem(QUEUE_PREFIX + "actions", JSON.stringify(queue));
  } catch (error) {
    console.error("Failed to queue action:", error);
  }
};

/**
 * Get all queued actions
 */
export const getQueuedActions = (): unknown[] => {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_PREFIX + "actions") || "[]");
  } catch {
    return [];
  }
};

/**
 * Clear queued actions after sync
 */
export const clearQueuedActions = (): void => {
  localStorage.removeItem(QUEUE_PREFIX + "actions");
};

/**
 * Check if currently online
 */
export const isOnline = (): boolean => {
  return navigator.onLine;
};

/**
 * Create a mock response for offline scenarios
 */
export const createOfflineResponse = (data: unknown, status = 200): Response => {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "X-Offline-Data": "true",
    },
  });
};

/**
 * Store appointment data for offline access
 */
export const storeAppointmentsOffline = (appointments: unknown[]): void => {
  setOfflineData("appointments", appointments);
};

/**
 * Get stored appointments
 */
export const getStoredAppointments = (): unknown[] | null => {
  return getOfflineData("appointments") as unknown[] | null;
};

/**
 * Clear old offline data
 */
export const clearOldOfflineData = (maxAgeSeconds: number = 86400): void => {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach((key) => {
      if (key.startsWith(STORAGE_PREFIX)) {
        const dataKey = key.replace(STORAGE_PREFIX, "");
        if (isDataStale(dataKey, maxAgeSeconds)) {
          localStorage.removeItem(key);
        }
      }
    });
  } catch (error) {
    console.error("Failed to clear old offline data:", error);
  }
};
