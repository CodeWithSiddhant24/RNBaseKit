import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * App Store Interface
 * Define your global app state here
 */
export interface AppState {
  // Add your global state properties here
  // Example: user: User | null;
  // Example: settings: Settings;
}

export interface AppStore extends AppState {
  // Add your actions here
  // Example: setUser: (user: User | null) => void;
  // Example: reset: () => void;
}

/**
 * Zustand Store
 * Global application state management
 */
export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      // Initial state
      // Add your initial state here

      // Actions
      // Example: setUser: (user) => set({ user }),
      // Example: reset: () => set({}),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

