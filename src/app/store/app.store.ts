import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Theme = 'light' | 'dark';

/**
 * App Store State Interface
 */
export interface AppStoreState {
  theme: Theme;
  isOnline: boolean;
}

/**
 * App Store Actions Interface
 */
export interface AppStoreActions {
  setTheme: (theme: Theme) => void;
  setIsOnline: (isOnline: boolean) => void;
}

/**
 * App Store Interface
 * Combines state and actions
 */
export interface AppStore extends AppStoreState, AppStoreActions {}

/**
 * Initial State
 */
const initialState: AppStoreState = {
  theme: 'light',
  isOnline: true, // Will be updated by network listener if implemented
};

/**
 * Zustand App Store
 * Global application state with theme and network status
 * 
 * Usage with selectors:
 * const theme = useAppStore((state) => state.theme);
 * const isOnline = useAppStore((state) => state.isOnline);
 * const setTheme = useAppStore((state) => state.setTheme);
 * 
 * Or with multiple selectors:
 * const { theme, isOnline } = useAppStore((state) => ({
 *   theme: state.theme,
 *   isOnline: state.isOnline,
 * }));
 */
export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      ...initialState,

      setTheme: (theme: Theme) => {
        set({ theme });
      },

      setIsOnline: (isOnline: boolean) => {
        set({ isOnline });
      },
    }),
    {
      name: 'app-store',
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist theme, not network status
      partialize: (state) => ({
        theme: state.theme,
      }),
    }
  )
);

/**
 * Initialize network status listener (optional)
 * Call this once in your app initialization if you want automatic network monitoring
 * 
 * Example with @react-native-community/netinfo:
 * 
 * import NetInfo from '@react-native-community/netinfo';
 * 
 * export const initializeNetworkListener = () => {
 *   const unsubscribe = NetInfo.addEventListener((state) => {
 *     useAppStore.getState().setIsOnline(state.isConnected ?? false);
 *   });
 * 
 *   NetInfo.fetch().then((state) => {
 *     useAppStore.getState().setIsOnline(state.isConnected ?? false);
 *   });
 * 
 *   return unsubscribe;
 * };
 */

