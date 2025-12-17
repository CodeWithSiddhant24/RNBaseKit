import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../theme';
import { setAuthLogout } from '../services/api';
import { useAuthStore } from '../../features/auth/presentation/store/auth.store';
import '../store'; // Initialize Zustand store

interface AppProviderProps {
  children: React.ReactNode;
}

/**
 * AppProvider
 * Root provider component that wraps all app-level providers
 * - NavigationContainer: React Navigation setup
 * - ThemeProvider: Light/dark theme management
 * - Zustand: State management initialization
 * - SafeAreaProvider: Safe area handling
 */
export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  // Setup auth logout function for axios interceptor
  useEffect(() => {
    const logout = useAuthStore.getState().logout;
    setAuthLogout(logout);
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <NavigationContainer>
          {children}
        </NavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>
  );
};

