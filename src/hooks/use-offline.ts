import { useEffect, useState, useCallback } from "react";
import { isOnline, getQueuedActions, clearQueuedActions, clearOldOfflineData } from "@/lib/offlineStorage";

interface UseOfflineOptions {
  onOnline?: () => void;
  onOffline?: () => void;
  autoSyncQueue?: boolean;
}

export const useOffline = ({
  onOnline,
  onOffline,
  autoSyncQueue = true,
}: UseOfflineOptions = {}) => {
  const [offline, setOffline] = useState(!isOnline());
  const [hasQueuedActions, setHasQueuedActions] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setOffline(false);
      setHasQueuedActions(false);
      clearOldOfflineData();
      onOnline?.();
    };

    const handleOffline = () => {
      setOffline(true);
      const queued = getQueuedActions();
      setHasQueuedActions(queued.length > 0);
      onOffline?.();
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [onOnline, onOffline]);

  const syncQueue = useCallback(() => {
    const actions = getQueuedActions();
    if (actions.length === 0) {
      setHasQueuedActions(false);
      return;
    }

    // Simulate syncing actions
    console.log("Syncing queued actions:", actions);
    clearQueuedActions();
    setHasQueuedActions(false);
  }, []);

  useEffect(() => {
    if (autoSyncQueue && !offline && hasQueuedActions) {
      syncQueue();
    }
  }, [offline, autoSyncQueue, hasQueuedActions, syncQueue]);

  return {
    offline,
    hasQueuedActions,
    syncQueue,
    isOnline: !offline,
  };
};
