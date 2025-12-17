import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useAppStore } from '../store/app.store';
import { lightTheme } from './light';
import { darkTheme } from './dark';
import type { LightTheme } from './light';
import type { DarkTheme } from './dark';

export type ThemeMode = 'light' | 'dark';

export type Theme = LightTheme | DarkTheme;

interface ThemeContextValue {
  theme: ThemeMode;
  colors: Theme['colors'];
  spacing: Theme['spacing'];
  borderRadius: Theme['borderRadius'];
  layout: Theme['layout'];
  typography: Theme['typography'];
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  forcedTheme?: ThemeMode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  forcedTheme,
}) => {
  const storeTheme = useAppStore((state) => state.theme);
  const systemTheme = useColorScheme();
  // Priority: forcedTheme > storeTheme > systemTheme
  const themeMode = forcedTheme || storeTheme || (systemTheme === 'dark' ? 'dark' : 'light');
  const isDark = themeMode === 'dark';

  const currentTheme = useMemo(
    () => (isDark ? darkTheme : lightTheme),
    [isDark]
  );

  const value = useMemo(
    () => ({
      theme: themeMode,
      colors: currentTheme.colors,
      spacing: currentTheme.spacing,
      borderRadius: currentTheme.borderRadius,
      layout: currentTheme.layout,
      typography: currentTheme.typography,
      isDark,
    }),
    [themeMode, currentTheme, isDark]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

