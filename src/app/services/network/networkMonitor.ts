import NetInfo, { type NetInfoState, type NetInfoSubscription } from '@react-native-community/netinfo';
import { useAppStore } from '../../store/app.store';

/**
 * Network Monitor Service
 * Monitors network connectivity and updates Zustand store
 * 
 * Usage:
 * import { networkMonitor } from '../services/network';
 * 
 * // Start monitoring
 * networkMonitor.start();
 * 
 * // Stop monitoring
 * networkMonitor.stop();
 */
class NetworkMonitor {
  private subscription: NetInfoSubscription | null = null;
  private isMonitoring = false;

  /**
   * Handle network state change
   * Updates Zustand store with current network status
   */
  private handleNetworkStateChange = (state: NetInfoState): void => {
    const isConnected = state.isConnected ?? false;
    const isInternetReachable = state.isInternetReachable ?? false;
    
    // Consider online if both connected and internet is reachable
    const isOnline = isConnected && isInternetReachable;
    
    // Update Zustand store
    useAppStore.getState().setIsOnline(isOnline);
    
    // Optional: Log network status changes (remove in production if not needed)
    if (__DEV__) {
      console.log('Network status changed:', {
        isConnected,
        isInternetReachable,
        isOnline,
        type: state.type,
      });
    }
  };

  /**
   * Start network monitoring
   * Subscribes to network state changes and updates store
   */
  start(): void {
    if (this.isMonitoring) {
      console.warn('Network monitor is already running');
      return;
    }

    // Fetch initial network state
    NetInfo.fetch().then((state) => {
      this.handleNetworkStateChange(state);
    });

    // Subscribe to network state changes
    this.subscription = NetInfo.addEventListener(this.handleNetworkStateChange);
    this.isMonitoring = true;

    if (__DEV__) {
      console.log('Network monitor started');
    }
  }

  /**
   * Stop network monitoring
   * Unsubscribes from network state changes
   */
  stop(): void {
    if (!this.isMonitoring) {
      console.warn('Network monitor is not running');
      return;
    }

    if (this.subscription) {
      this.subscription();
      this.subscription = null;
    }

    this.isMonitoring = false;

    if (__DEV__) {
      console.log('Network monitor stopped');
    }
  }

  /**
   * Check if monitoring is active
   */
  isActive(): boolean {
    return this.isMonitoring;
  }

  /**
   * Get current network state
   * Returns a promise with current network information
   */
  async getCurrentState(): Promise<NetInfoState> {
    return NetInfo.fetch();
  }

  /**
   * Manually refresh network state
   * Useful for checking connectivity on demand
   */
  async refresh(): Promise<void> {
    const state = await NetInfo.fetch();
    this.handleNetworkStateChange(state);
  }
}

/**
 * Network Monitor Instance
 * Singleton instance for app-wide network monitoring
 */
export const networkMonitor = new NetworkMonitor();

