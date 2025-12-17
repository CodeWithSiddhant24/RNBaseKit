import { useEffect } from 'react';
import { useAppStore } from '../../app/store/app.store';
import { networkMonitor } from '../../app/services/network';

/**
 * Network Status Hook Return Type
 */
export interface UseNetStatusReturn {
  /**
   * Online status
   * True if device is connected to internet
   */
  isOnline: boolean;

  /**
   * Offline status
   * True if device is not connected to internet
   */
  isOffline: boolean;

  /**
   * Refresh network status manually
   */
  refresh: () => Promise<void>;
}

/**
 * Network Status Hook
 * Exposes online status from Zustand store and ensures network monitoring is active
 * 
 * Uses Zustand store (useAppStore) for state management and NetInfo (via networkMonitor)
 * for network connectivity detection.
 * 
 * @returns Object containing online status and helper functions
 * 
 * @example
 * ```tsx
 * const { isOnline, isOffline, refresh } = useNetStatus();
 * 
 * if (isOffline) {
 *   return <OfflineMessage />;
 * }
 * 
 * // Manually refresh network status
 * await refresh();
 * ```
 */
export const useNetStatus = (): UseNetStatusReturn => {
  const isOnline = useAppStore((state) => state.isOnline);

  useEffect(() => {
    // Ensure network monitoring is started when hook is used
    if (!networkMonitor.isActive()) {
      networkMonitor.start();
    }

    // Cleanup on unmount (optional - you may want to keep monitoring active)
    return () => {
      // Uncomment if you want to stop monitoring when component unmounts
      // networkMonitor.stop();
    };
  }, []);

  return {
    isOnline,
    isOffline: !isOnline,
    refresh: async () => {
      await networkMonitor.refresh();
    },
  };
};

